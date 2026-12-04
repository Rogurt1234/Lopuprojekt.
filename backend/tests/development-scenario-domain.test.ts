import { randomUUID } from 'node:crypto';
import { DateTime } from 'luxon';
import { afterAll, afterEach, beforeAll, expect, it, vi } from 'vitest';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { defaultPreferences, persistPreferences } from '../src/services/preferences.js';
import { getElectricity } from '../src/services/electricity.js';
import { getElectricityForecast, forecastRange } from '../src/services/forecast/read.js';
import { updateEnergy } from '../src/services/energy.js';
import { dailyDigest } from '../src/services/digest.js';
import { registerDevice, pairingCode, pairDevice } from '../src/services/devices.js';
import { deviceFeed } from '../src/services/device-feed.js';
import { scenarioForecast } from '../src/mocks/forecast-scenarios.js';
import { requestContext } from '../src/lib/request-context.js';
import { activeScenario, developmentReadKey } from '../src/lib/development-controls.js';
import { runBackgroundJob } from '../src/lib/job-context.js';
import type { DevelopmentScenario } from '../src/api/development-types.js';
import { endpoints } from '../src/api/schemas.js';
const prefix = 'scenario-domain-' + randomUUID();
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
const clock = '2026-12-23T16:30:00+02:00';
let userId = '',
  deviceId = '';
function scoped<T>(scenario: DevelopmentScenario, work: () => T, now?: string) {
  return requestContext.run(
    {
      requestId: prefix,
      developmentScenario: scenario,
      ...(now ? { developmentClock: Date.parse(now) } : {}),
      calendar: { timezone: 'Europe/Tallinn', ...(now ? { now: Date.parse(now) } : {}) },
    },
    work,
  );
}
beforeAll(async () => {
  config.MOCK_MODE = true;
  await seed();
  await loadFixtures();
  const user = await db.user.create({
    data: {
      email: prefix + '@hommik.test',
      displayName: 'Owned scenario test',
      passwordHash: 'no-login-test-account',
      emailVerified: true,
    },
  });
  userId = user.id;
  await persistPreferences(userId, await defaultPreferences());
  const registration = await registerDevice(prefix);
  deviceId = registration.deviceId;
  await pairDevice((await pairingCode(deviceId)).code, userId);
}, 60000);
afterEach(() => vi.restoreAllMocks());
afterAll(async () => {
  Object.assign(config, initial);
  if (deviceId) await db.device.deleteMany({ where: { id: deviceId } });
  if (userId) await db.user.deleteMany({ where: { id: userId } });
  await db.$disconnect();
});
it('prices negative spot before dated components/VAT and chooses the final-price window without persistence', async () => {
  const before = await Promise.all([
    db.electricityPrice.count(),
    db.streamMessage.count({ where: { type: 'electricity.published' } }),
    db.notification.count(),
  ]);
  const outbound = vi
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('No external scenario requests.'));
  const result = await scoped('negative-prices', () => getElectricity('today'), clock);
  endpoints
    .find((row) => row.method === 'get' && row.path === '/electricity')!
    .response!.parse(result);
  expect(result.prices).toHaveLength(96);
  expect(
    result.prices.every(
      (slot) => slot.price === -50 && slot.spotCentsKwh === -5 && slot.breakdown.energy === -5,
    ),
  ).toBe(true);
  expect(result.prices.some((slot) => slot.finalCentsKwh > 0)).toBe(true);
  for (const slot of result.prices) {
    expect(Object.values(slot.breakdown).reduce((sum, value) => sum + value, 0)).toBeCloseTo(
      slot.finalCentsKwh,
      8,
    );
    const net = Object.entries(slot.breakdown)
      .filter(([key]) => key !== 'vat')
      .reduce((sum, [, value]) => sum + value, 0);
    expect(slot.breakdown.vat).toBeCloseTo(net * result.vatRate, 8);
  }
  expect(result.cheapestWindow?.from).toBe('2026-12-22T22:00:00.000Z');
  expect(result.cheapestWindow?.hours).toBe(3);
  expect(outbound).not.toHaveBeenCalled();
  expect(
    await Promise.all([
      db.electricityPrice.count(),
      db.streamMessage.count({ where: { type: 'electricity.published' } }),
      db.notification.count(),
    ]),
  ).toEqual(before);
  expect(
    await db.apiCache.findUnique({ where: { key: 'electricity:2026-12-22T22:00:00.000Z' } }),
  ).toBeNull();
});
it('withholds tomorrow after the fixture publication time without changing today or stored prices', async () => {
  const normal = await requestContext.run(
    {
      requestId: prefix,
      developmentClock: Date.parse(clock),
      calendar: { timezone: 'Europe/Tallinn', now: Date.parse(clock) },
    },
    () => getElectricity('today'),
  );
  const count = await db.electricityPrice.count();
  const tomorrow = await scoped('no-tomorrow-prices', () => getElectricity('tomorrow'), clock);
  expect(tomorrow).toMatchObject({
    available: false,
    prices: [],
    current: null,
    cheapestWindow: null,
  });
  const today = await scoped('no-tomorrow-prices', () => getElectricity('today'), clock);
  expect(today.prices).toEqual(normal.prices);
  expect(await db.electricityPrice.count()).toBe(count);
});
it('keeps negative forecast medians and original spreads without altering snapshots', async () => {
  const normal = await getElectricityForecast(7);
  const before = await db.forecastSnapshot.findMany({
    select: { id: true, payload: true },
    orderBy: { id: 'asc' },
  });
  const negative = await scoped('negative-prices', () => getElectricityForecast(7));
  expect(negative.slots.length).toBeGreaterThan(0);
  const originals = new Map(normal.slots.map((slot) => [slot.from, slot]));
  for (const slot of negative.slots) {
    expect(slot.p50).toBe(-50);
    const prior = originals.get(slot.from)!;
    expect(slot.p50 - slot.p10).toBeCloseTo(prior.p50 - prior.p10, 8);
    expect(slot.p90 - slot.p50).toBeCloseTo(prior.p90 - prior.p50, 8);
    expect(slot.source).toBe(prior.source);
  }
  expect(
    await db.forecastSnapshot.findMany({
      select: { id: true, payload: true },
      orderBy: { id: 'asc' },
    }),
  ).toEqual(before);
});
it('retains model forecasts when tomorrow has no official mock observations', async () => {
  const result = await scoped('no-tomorrow-prices', () => getElectricityForecast(7));
  const { start } = forecastRange(7),
    end = start.plus({ days: 1 });
  const tomorrow = result.slots.filter(
    (slot) => Date.parse(slot.from) >= +start && Date.parse(slot.from) < +end,
  );
  expect(tomorrow.length).toBeGreaterThan(0);
  expect(tomorrow.every((slot) => slot.source === 'forecast')).toBe(true);
});
it('omits only first-day official slots while retaining later data and original arrays', () => {
  const day = DateTime.fromISO('2026-12-06T00:00:00Z');
  const observed = [0, 24].map((hours) => ({
    from: day.plus({ hours }).toISO()!,
    to: day.plus({ hours: hours + 1 }).toISO()!,
    price: 50,
  }));
  const result = scoped('no-tomorrow-prices', () =>
    scenarioForecast([], observed, day.plus({ days: 1 }).toJSDate()),
  );
  expect(result.observed).toEqual([observed[1]]);
  expect(observed).toHaveLength(2);
});
it('keeps fixed-contract energy despite the negative exchange fixture', async () => {
  await updateEnergy(userId, { contract: 'fixed', fixedPriceCentsKwh: 10 });
  const fixed = await scoped('negative-prices', () => getElectricity('today', userId), clock);
  expect(
    fixed.prices.every((slot) => slot.spotCentsKwh === -5 && slot.breakdown.energy === 10),
  ).toBe(true);
  await updateEnergy(userId, { contract: 'spot', fixedPriceCentsKwh: null });
});
it('does not store controlled digests in the ordinary daily cache', async () => {
  const count = await db.digest.count({ where: { userId } });
  await scoped('stale', () => dailyDigest(userId));
  expect(await db.digest.count({ where: { userId } })).toBe(count);
});
it('keeps controlled display plans separate from an ordinary plan at the same clock', async () => {
  const device = await db.device.findUniqueOrThrow({ where: { id: deviceId } });
  const negative = await scoped('negative-prices', () => deviceFeed(device), clock);
  const ordinary = await requestContext.run(
    {
      requestId: prefix,
      developmentClock: Date.parse(clock),
      calendar: { timezone: 'Europe/Tallinn', now: Date.parse(clock) },
    },
    () => deviceFeed(device),
  );
  expect(negative.planId).not.toBe(ordinary.planId);
  const plans = await db.devicePlan.findMany({ where: { deviceId } });
  expect(
    plans.some(
      (plan) => plan.id === negative.planId && plan.cacheKey.endsWith(':scenario:negative-prices'),
    ),
  ).toBe(true);
  expect(
    plans.some((plan) => plan.id === ordinary.planId && !plan.cacheKey.includes(':scenario:')),
  ).toBe(true);
  const scene = negative.scenes.find((row) => row.type === 'electricity')!;
  expect(
    (scene.data as { prices: { price: number }[] }).prices.every((slot) => slot.price === -50),
  ).toBe(true);
}, 30000);
it('removes controls from background jobs and preserves the outer request scope', async () => {
  await scoped('negative-prices', async () => {
    expect(activeScenario()).toBe('negative-prices');
    await runBackgroundJob(prefix, async () => {
      expect(activeScenario()).toBeUndefined();
      expect(developmentReadKey()).toBeNull();
    });
    expect(activeScenario()).toBe('negative-prices');
  });
});
