import { beforeAll, afterAll, it, expect, vi } from 'vitest';
import request from 'supertest';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { createApp } from '../src/app.js';
import { defaultEnergy, finalSlotSchema, energySettingsSchema } from '../src/api/energy-types.js';
import { calculateFinal, tariffCatalog } from '../src/services/energy.js';
import { tokenHash } from '../src/services/account-security.js';
import { deviceFeed } from '../src/services/device-feed.js';
import { defaultDisplaySettings } from '../src/api/device-types.js';
import { updatePreferences } from '../src/services/preferences.js';
import { checkPriceAlerts } from '../src/services/electricity-tools.js';
import { z } from 'zod';
import fixture from '../src/mocks/data/v10-fixes.json' with { type: 'json' };
const app = createApp(),
  guest = request.agent(app).set('Origin', 'http://localhost:5173'),
  owner = request.agent(app).set('Origin', 'http://localhost:5173'),
  mode = config.MOCK_MODE;
let userId = '',
  guestToken = '';
const settings = {
  ...defaultEnergy,
  contract: 'fixed' as const,
  fixedPriceCentsKwh: 7.25,
  sellerMarginCentsKwh: 2,
  monthlyConsumptionKwh: 250,
};
const electricity = z.object({
  energySettings: energySettingsSchema,
  current: finalSlotSchema.nullable(),
  prices: z.array(finalSlotSchema),
});
beforeAll(async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockRejectedValue(new Error('No external network in pricing regressions')),
  );
  config.MOCK_MODE = true;
  await seed();
  await loadFixtures();
  userId = (
    await owner
      .post('/api/v1/auth/register')
      .send({
        email: 'v10-pricing@hommik.test',
        displayName: 'Pricing',
        password: 'Aurora-Pine-7294!',
      })
      .expect(201)
  ).body.user.id as string;
  guestToken = (await guest.get('/api/v1/onboarding').expect(200)).body.guestSessionId as string;
  await guest
    .put('/api/v1/onboarding/steps/energy')
    .send({ data: { ...settings, paysForElectricity: true } })
    .expect(200);
}, 60000);
afterAll(async () => {
  if (userId) await db.user.delete({ where: { id: userId } });
  if (guestToken) await db.guestSession.deleteMany({ where: { id: tokenHash(guestToken) } });
  config.MOCK_MODE = mode;
  vi.unstubAllGlobals();
  await db.$disconnect();
});
it('keeps the explicit v10 fixture consistent with the shared verified tariff calculation', async () => {
  const catalog = await tariffCatalog(new Date(fixture.slot.from)),
    network = catalog.networks.find(
      (n) =>
        n.operator === fixture.energySettings.operator &&
        n.package === fixture.energySettings.package,
    )!;
  const result = calculateFinal(
    { from: fixture.slot.from, to: fixture.slot.to, price: fixture.slot.price },
    fixture.energySettings as typeof defaultEnergy,
    network,
    catalog.components,
  );
  expect(result.finalCentsKwh).toBeCloseTo(fixture.slot.finalCentsKwh, 10);
  for (const key of Object.keys(result.breakdown) as (keyof typeof result.breakdown)[])
    expect(result.breakdown[key]).toBeCloseTo(fixture.slot.breakdown[key], 10);
});
it('uses saved guest energy settings consistently in public slots, windows, preview and catalog samples', async () => {
  const prices = electricity.parse(
    (await guest.get('/api/v1/electricity?day=today').expect(200)).body,
  );
  expect(prices.energySettings).toMatchObject({ contract: 'fixed', sellerMarginCentsKwh: 2 });
  const preview = (
    await guest.post('/api/v1/onboarding/preview').send({ preferences: {} }).expect(200)
  ).body.electricity as unknown;
  expect(finalSlotSchema.parse(preview)).toEqual(prices.current);
  const features = (await guest.get('/api/v1/catalog/features').expect(200)).body.features as {
    id: string;
    sample: unknown;
  }[];
  expect(finalSlotSchema.parse(features.find((f) => f.id === 'electricity')!.sample)).toEqual(
    prices.current,
  );
  const w = (await guest.get('/api/v1/electricity/window?hours=1').expect(200)).body as {
    from: string;
    to: string;
    avgFinalCentsKwh: number;
    avgBreakdown: Record<string, number>;
  };
  const rows = prices.prices.filter((p) => p.from >= w.from && p.to <= w.to);
  const duration = Date.parse(w.to) - Date.parse(w.from);
  expect(w.avgFinalCentsKwh).toBeCloseTo(
    rows.reduce((sum, p) => sum + p.finalCentsKwh * (Date.parse(p.to) - Date.parse(p.from)), 0) /
      duration,
    10,
  );
  expect(Object.values(w.avgBreakdown).reduce((a, b) => a + b, 0)).toBeCloseTo(
    w.avgFinalCentsKwh,
    10,
  );
  await guest.get('/api/v1/electricity/monthly-estimate').expect(200);
});
it('applies guest settings to forecasts and both cost scenarios for a fixed contract', async () => {
  const official = electricity.parse(
    (await guest.get('/api/v1/electricity?day=tomorrow').expect(200)).body,
  );
  const f = (await guest.get('/api/v1/electricity/forecast?days=7').expect(200)).body as {
    slots: { from: string; finalCentsKwhP50: number }[];
  };
  const first = f.slots[0]!,
    same = official.prices.find((p) => p.from === first.from)!;
  expect(first.finalCentsKwhP50).toBeCloseTo(same.finalCentsKwh, 10);
  const best = (await guest.get('/api/v1/electricity/forecast/best-days?hours=3&kwh=6').expect(200))
    .body as { windows: { costEurP10: number; costEurP50: number; costEurP90: number }[] };
  expect(best.windows).toHaveLength(7);
  for (const w of best.windows) {
    expect(w.costEurP10).toBeCloseTo(w.costEurP50, 10);
    expect(w.costEurP90).toBeCloseTo(w.costEurP50, 10);
  }
});
it('prioritizes account settings and uses the same slot values in owner device scenes and alerts', async () => {
  const own = { ...settings, fixedPriceCentsKwh: 9, sellerMarginCentsKwh: 0.5 };
  await owner.put('/api/v1/me/energy-settings').send(own).expect(200);
  const prices = electricity.parse(
    (
      await owner
        .get('/api/v1/electricity?day=today')
        .set('Cookie', 'hommik_guest=' + guestToken)
        .expect(200)
    ).body,
  );
  expect(prices.energySettings.sellerMarginCentsKwh).toBe(0.5);
  await updatePreferences(userId, { features: { enabled: ['electricity'], hidden: [] } });
  const display = defaultDisplaySettings();
  display.scenes = display.scenes.filter((s) => s.type === 'electricity');
  const device = await db.device.create({
    data: {
      serialHash: 'v10-pricing-device',
      serialSuffix: 'V10P',
      tokenHash: 'v10-pricing-token',
      ownerId: userId,
      settings: display,
    },
  });
  const feed = await deviceFeed(device),
    scene = electricity.parse(feed.scenes.find((s) => s.type === 'electricity')!.data);
  const all = [
    ...prices.prices,
    ...electricity.parse((await owner.get('/api/v1/electricity?day=tomorrow').expect(200)).body)
      .prices,
  ];
  for (const slot of scene.prices) expect(slot).toEqual(all.find((p) => p.from === slot.from));
  const tomorrow = electricity.parse(
    (await owner.get('/api/v1/electricity?day=tomorrow').expect(200)).body,
  );
  const alert = await db.priceAlert.create({ data: { userId, thresholdCentsKwhWithVat: 1000 } });
  await checkPriceAlerts();
  const notice = await db.notification.findFirstOrThrow({ where: { alertId: alert.id } });
  expect(notice.body).toContain(
    Math.min(...tomorrow.prices.map((p) => p.finalCentsKwh)).toFixed(2) + ' s/kWh',
  );
  await db.device.delete({ where: { id: device.id } });
});
it('ignores forged, expired and consumed guest sessions without creating a replacement', async () => {
  const before = await db.guestSession.count();
  const fallback = async (cookie: string) =>
    electricity.parse(
      (await request(app).get('/api/v1/electricity').set('Cookie', cookie).expect(200)).body,
    );
  expect((await fallback('hommik_guest=' + 'f'.repeat(64))).energySettings).toMatchObject(
    defaultEnergy,
  );
  await db.guestSession.update({
    where: { id: tokenHash(guestToken) },
    data: { expiresAt: new Date(0) },
  });
  expect((await fallback('hommik_guest=' + guestToken)).energySettings).toMatchObject(
    defaultEnergy,
  );
  await db.guestSession.update({
    where: { id: tokenHash(guestToken) },
    data: { expiresAt: new Date(Date.now() + 86400000), consumedAt: new Date() },
  });
  expect((await fallback('hommik_guest=' + guestToken)).energySettings).toMatchObject(
    defaultEnergy,
  );
  expect(await db.guestSession.count()).toBe(before);
});
