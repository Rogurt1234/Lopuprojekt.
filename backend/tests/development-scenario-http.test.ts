import { authenticatedRequests } from './helpers/authenticated-requests.js';
import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import request from 'supertest';
import { z } from 'zod';
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { defaultPreferences, persistPreferences } from '../src/services/preferences.js';
import { registerDevice, pairingCode, pairDevice } from '../src/services/devices.js';
import { endpoints } from '../src/api/schemas.js';
import { CANONICAL_JSON, canonicalModel } from '../src/api/conventions/representation.js';
const viewerRequest = authenticatedRequests();

const app = createApp();
const prefix = 'scenario-http-' + randomUUID();
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
const clock = '2026-12-24T16:30:00+02:00';
let userId = '',
  cookie = '',
  deviceId = '',
  token = '';
beforeAll(async () => {
  config.MOCK_MODE = true;
  await seed();
  await loadFixtures();
  const password = 'Scenario-regression-17!';
  const user = await db.user.create({
    data: {
      email: prefix + '@hommik.test',
      displayName: 'Scenario HTTP',
      passwordHash: await bcrypt.hash(password, 4),
      emailVerified: true,
    },
  });
  userId = user.id;
  await persistPreferences(userId, await defaultPreferences());
  const login = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: user.email, password })
    .expect(200);
  cookie = z.array(z.string()).min(1).parse(login.headers['set-cookie'])[0]!.split(';')[0]!;
  const device = await registerDevice(prefix);
  deviceId = device.deviceId;
  token = device.deviceToken;
  await pairDevice((await pairingCode(deviceId)).code, userId);
}, 60000);
beforeEach(() => {
  config.MOCK_MODE = true;
  config.NODE_ENV = 'test';
});
afterEach(() => {
  Object.assign(config, initial);
  vi.restoreAllMocks();
});
afterAll(async () => {
  Object.assign(config, initial);
  if (deviceId) await db.device.deleteMany({ where: { id: deviceId } });
  if (userId) await db.user.deleteMany({ where: { id: userId } });
  await db.$disconnect();
});
function schema(path: string, canonical: boolean) {
  const endpoint = endpoints.find((row) => row.method === 'get' && row.path === path)!;
  return canonical ? canonicalModel(endpoint).schema : endpoint.response!;
}
it.each([false, true])(
  'empties populated news without retaining cursors (canonical=%s)',
  async (canonical) => {
    const query = () =>
      viewerRequest(app)
        .get('/api/v1/news?limit=1')
        .set('Accept', canonical ? CANONICAL_JSON : 'application/json');
    const before = await query().expect(200);
    const original = canonical ? before.body.data : before.body;
    expect(original.items).toHaveLength(1);
    expect(original.nextCursor).toBeTruthy();
    const empty = await query().set('X-Hommik-Scenario', 'empty').expect(200);
    schema('/news', canonical).parse(empty.body);
    expect(canonical ? empty.body.data : empty.body).toMatchObject({ items: [], nextCursor: null });
    expect(empty.headers['cache-control']).toBe('private, no-store');
    expect(empty.headers['x-hommik-scenario']).toBe('empty');
    const after = await query().expect(200);
    expect((canonical ? after.body.data : after.body).items).toEqual(original.items);
  },
);
it.each([false, true])(
  'marks a real cached mock weather result stale (canonical=%s)',
  async (canonical) => {
    const query = () =>
      viewerRequest(app)
        .get('/api/v1/weather?city=tallinn')
        .set('Accept', canonical ? CANONICAL_JSON : 'application/json');
    const original = await query().expect(200);
    const stale = await query().set('X-Hommik-Scenario', 'stale').expect(200);
    schema('/weather', canonical).parse(stale.body);
    expect(stale.body.stale).toBe(true);
    expect(stale.body.updatedAt).toBe(original.body.updatedAt);
    expect((canonical ? stale.body.data : stale.body).current).toEqual(
      (canonical ? original.body.data : original.body).current,
    );
  },
);
it.each(['error-upstream', 'error-not-configured'])(
  'simulates %s only after successful validation',
  async (scenario) => {
    const expected = scenario === 'error-upstream' ? 'UPSTREAM_UNAVAILABLE' : 'NOT_CONFIGURED';
    for (const accept of ['application/json', CANONICAL_JSON]) {
      const response = await viewerRequest(app)
        .get('/api/v1/weather?city=tallinn')
        .set('Accept', accept)
        .set('X-Hommik-Scenario', scenario)
        .expect(503);
      expect(response.body.error.code).toBe(expected);
      const invalid = await viewerRequest(app)
        .get('/api/v1/weather?city=tallinn&surprise=1')
        .set('Accept', accept)
        .set('X-Hommik-Scenario', scenario)
        .expect(400);
      expect(invalid.body.error.code).toBe('VALIDATION_ERROR');
    }
  },
);
it('preserves actual authentication and ownership failures', async () => {
  await request(app).get('/api/v1/me/preferences').set('X-Hommik-Scenario', 'empty').expect(401);
  await viewerRequest(app)
    .get(`/api/v1/devices/${deviceId}/display-settings`)
    .set('X-Hommik-Scenario', 'error-upstream')
    .expect(404);
  const response = await request(app)
    .get('/api/v1/devices/not-this-device/display-settings')
    .set('Authorization', 'Bearer ' + token)
    .set('X-Hommik-Scenario', 'empty');
  expect([403, 404]).toContain(response.status);
  expect(response.body.error.code).not.toBe('UPSTREAM_UNAVAILABLE');
});
it('validates signed catalogue cursors before applying simulated errors or emptiness', async () => {
  for (const scenario of ['empty', 'error-upstream']) {
    const response = await viewerRequest(app)
      .get('/api/v1/cities?cursor=tampered&pageSize=1')
      .set('Accept', CANONICAL_JSON)
      .set('X-Hommik-Scenario', scenario)
      .expect(400);
    expect(response.body.error.code).toBe('INVALID_CURSOR');
  }
});
it('preserves response contract failures rather than masking them with an upstream scenario', async () => {
  const spy = vi
    .spyOn(db.nameDay, 'findUnique')
    .mockResolvedValue({ month: 12, day: 24, names: [17] } as never);
  const response = await viewerRequest(app)
    .get('/api/v1/nameday?date=2026-12-24')
    .set('X-Hommik-Scenario', 'error-upstream')
    .expect(500);
  expect(response.body.error.code).toBe('RESPONSE_SCHEMA_ERROR');
  expect(spy).toHaveBeenCalled();
});
it('uses negative spot prices before the final tariff calculation without writing source history', async () => {
  const before = await Promise.all([
    db.electricityPrice.count(),
    db.streamMessage.count({ where: { type: 'electricity.published' } }),
  ]);
  const response = await viewerRequest(app)
    .get('/api/v1/electricity')
    .set('X-Hommik-Now', clock)
    .set('X-Hommik-Scenario', 'negative-prices')
    .expect(200);
  schema('/electricity', false).parse(response.body);
  expect(response.body.prices).toHaveLength(96);
  expect(
    response.body.prices.every((slot: { spotCentsKwh: number }) => slot.spotCentsKwh === -5),
  ).toBe(true);
  expect(
    response.body.prices.some((slot: { finalCentsKwh: number }) => slot.finalCentsKwh > 0),
  ).toBe(true);
  expect(
    await Promise.all([
      db.electricityPrice.count(),
      db.streamMessage.count({ where: { type: 'electricity.published' } }),
    ]),
  ).toEqual(before);
});
it('hides tomorrow without hiding today after the normal publication time', async () => {
  for (const day of ['today', 'tomorrow']) {
    const response = await viewerRequest(app)
      .get('/api/v1/electricity?day=' + day)
      .set('X-Hommik-Now', clock)
      .set('X-Hommik-Scenario', 'no-tomorrow-prices')
      .expect(200);
    expect(response.body.available).toBe(day === 'today');
    expect(response.body.prices.length).toBe(day === 'today' ? 96 : 0);
  }
});
it('changes device presentation without changing heartbeat, settings or ownership generation', async () => {
  const before = await db.device.findUniqueOrThrow({ where: { id: deviceId } });
  const offline = await request(app)
    .get('/api/v1/me/devices')
    .set('Cookie', cookie)
    .set('X-Hommik-Scenario', 'offline-device')
    .expect(200);
  const shown = offline.body.devices.find((row: { id: string }) => row.id === deviceId);
  expect(shown.offline).toBe(true);
  expect(Date.now() - Date.parse(shown.lastSeenAt)).toBeGreaterThanOrEqual(29 * 60000);
  const night = await request(app)
    .get(`/api/v1/devices/${deviceId}/display-settings`)
    .set('Authorization', 'Bearer ' + token)
    .set('X-Hommik-Scenario', 'night-mode')
    .expect(200);
  schema('/devices/:id/display-settings', false).parse(night.body);
  expect(JSON.stringify(night.body)).toContain('"brightness":10');
  expect(await db.device.findUniqueOrThrow({ where: { id: deviceId } })).toEqual(before);
});
it.each(['real', 'production'] as const)(
  'ignores even invalid selection in %s mode',
  async (mode) => {
    if (mode === 'real') config.MOCK_MODE = false;
    else config.NODE_ENV = 'production';
    for (const scenario of ['empty', 'unrecognized']) {
      const response = await viewerRequest(app)
        .get('/api/v1/cities')
        .set('X-Hommik-Scenario', scenario)
        .expect(200);
      expect(response.body.cities.length).toBeGreaterThan(0);
      expect(response.headers['x-hommik-scenario']).toBeUndefined();
    }
  },
);
it('ignores invalid controls on writes and preserves the actual login error', async () => {
  const response = await request(app)
    .post('/api/v1/auth/login')
    .set('X-Hommik-Scenario', 'invalid')
    .send({ email: prefix + '-absent@hommik.test', password: 'Absent-user-17!' })
    .expect(401);
  expect(response.body.error.code).toBe('INVALID_CREDENTIALS');
  expect(response.headers['x-hommik-scenario']).toBeUndefined();
});
it('delays an actual HTTP read for three seconds within its extended budget', async () => {
  const start = performance.now();
  await viewerRequest(app).get('/api/v1/cities').set('X-Hommik-Scenario', 'slow').expect(200);
  expect(performance.now() - start).toBeGreaterThanOrEqual(2950);
});
it.each([
  ['/markets/heatmap?universe=us', 'sectors'],
  ['/markets/movers?universe=us', 'gainers'],
  ['/markets/compare?symbols=AAPL,MSFT&range=1M', 'series'],
])('empties the populated static collection %s in both representations', async (path, field) => {
  const size = (body: Record<string, unknown>) => {
    const value = body[field!] ?? body.items;
    return Array.isArray(value)
      ? value.length
      : z.object({ items: z.array(z.unknown()) }).parse(value).items.length;
  };
  for (const accept of ['application/json', CANONICAL_JSON]) {
    const original = await viewerRequest(app)
      .get('/api/v1' + path)
      .set('Accept', accept)
      .expect(200);
    expect(size(accept === CANONICAL_JSON ? original.body.data : original.body)).toBeGreaterThan(0);
    const empty = await viewerRequest(app)
      .get('/api/v1' + path)
      .set('Accept', accept)
      .set('X-Hommik-Scenario', 'empty')
      .expect(200);
    expect(size(accept === CANONICAL_JSON ? empty.body.data : empty.body)).toBe(0);
  }
});
it('retains the declared ordinary search/what-if and savings schemas on static paths', async () => {
  for (const path of [
    '/markets/search?q=apple',
    '/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02',
    '/me/automations/savings',
  ]) {
    const contract = path.split('?')[0]!;
    for (const accept of ['application/json', CANONICAL_JSON]) {
      const response = await request(app)
        .get('/api/v1' + path)
        .set('Cookie', cookie)
        .set('Accept', accept)
        .set('X-Hommik-Scenario', 'empty')
        .expect(200);
      schema(contract, accept === CANONICAL_JSON).parse(response.body);
    }
  }
});
it('retains canonical validation details before empty simulation', async () => {
  for (const path of [
    '/electricity/forecast?days=8',
    '/electricity/forecast/best-days?hours=1.1',
  ]) {
    const response = await viewerRequest(app)
      .get('/api/v1' + path)
      .set('Accept', CANONICAL_JSON)
      .set('X-Hommik-Scenario', 'empty')
      .expect(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.details.length).toBeGreaterThan(0);
  }
});
