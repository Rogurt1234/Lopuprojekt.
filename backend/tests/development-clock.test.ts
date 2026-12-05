import { authenticatedRequests } from './helpers/authenticated-requests.js';
import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { DateTime } from 'luxon';
import request from 'supertest';
import { z } from 'zod';
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { replayDailyCurve } from '../src/mocks/clock.js';
import { defaultPreferences, persistPreferences } from '../src/services/preferences.js';
import { registerDevice, pairingCode, pairDevice } from '../src/services/devices.js';
import { deviceFeedSchema } from '../src/api/device-types.js';
import { endpoints } from '../src/api/schemas.js';
import { CANONICAL_JSON } from '../src/api/conventions/representation.js';
import { requestContext } from '../src/lib/request-context.js';
import { calendarNow, dayRange, localDate } from '../src/lib/time.js';
import fixture from '../src/mocks/data/v29-clock.json' with { type: 'json' };
const viewerRequest = authenticatedRequests();

const app = createApp();
const prefix = 'clock-' + randomUUID();
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
let userId = '',
  cookie = '',
  deviceId = '',
  deviceToken = '';
beforeAll(async () => {
  config.MOCK_MODE = true;
  await seed();
  await loadFixtures();
  const password = 'Clock-regression-17!';
  const user = await db.user.create({
    data: {
      email: prefix + '@hommik.test',
      displayName: 'Clock tests',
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
  const registration = await registerDevice(prefix);
  deviceId = registration.deviceId;
  deviceToken = registration.deviceToken;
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
it('validates every exact clock fixture against the published native schema', () => {
  for (const row of fixture.cases) {
    const [method, path] = row.operation.split(' ');
    endpoints
      .find((item) => item.method === method!.toLowerCase() && item.path === path)!
      .response!.parse(row.response);
  }
});
it('uses the requested nameday and lets an explicit date take precedence', async () => {
  const response = await viewerRequest(app)
    .get('/api/v1/nameday')
    .set('X-Hommik-Now', fixture.clock)
    .expect(200);
  expect(response.body).toEqual(fixture.cases[0]!.response);
  expect(response.headers['x-hommik-now']).toBe(fixture.normalizedClock);
  expect(response.headers.vary).toContain('X-Hommik-Now');
  const explicit = await viewerRequest(app)
    .get('/api/v1/nameday?date=2026-02-24')
    .set('X-Hommik-Now', fixture.clock)
    .expect(200);
  expect(explicit.body.date).toBe('2026-02-24');
});
it('preserves the clock through canonical timezone negotiation', async () => {
  const response = await viewerRequest(app)
    .get('/api/v1/nameday?tz=Pacific%2FHonolulu&lang=en')
    .set('Accept', CANONICAL_JSON)
    .set('X-Hommik-Now', fixture.clock)
    .expect(200);
  expect(response.body.data.date).toBe('2026-12-23');
  expect(response.body.timezone).toBe('Pacific/Honolulu');
});
it('isolates concurrent requests and never sets a process-wide clock', async () => {
  const before = Date.now();
  const [christmas, february, normal] = await Promise.all([
    viewerRequest(app).get('/api/v1/nameday').set('X-Hommik-Now', fixture.clock),
    viewerRequest(app).get('/api/v1/nameday').set('X-Hommik-Now', '2026-02-24T12:00:00+02:00'),
    viewerRequest(app).get('/api/v1/nameday'),
  ]);
  expect(christmas.body.date).toBe('2026-12-24');
  expect(february.body.date).toBe('2026-02-24');
  expect(normal.body.date).toBe(localDate());
  expect(normal.headers['x-hommik-now']).toBeUndefined();
  expect(Date.now()).toBeGreaterThanOrEqual(before);
  expect(requestContext.getStore()).toBeUndefined();
});
it.each(fixture.invalid)('rejects invalid mock clock %s', async (now) => {
  const response = await viewerRequest(app)
    .get('/api/v1/nameday')
    .set('X-Hommik-Now', now)
    .expect(400);
  expect(response.body.error.code).toBe('VALIDATION_ERROR');
});
it.each(['real', 'production'] as const)(
  'ignores both valid and invalid controls in %s mode',
  async (mode) => {
    if (mode === 'real') config.MOCK_MODE = false;
    else config.NODE_ENV = 'production';
    for (const now of [fixture.clock, fixture.invalid[0]!]) {
      const response = await viewerRequest(app)
        .get('/api/v1/nameday')
        .set('X-Hommik-Now', now)
        .expect(200);
      expect(response.body.date).toBe(localDate());
      expect(response.headers['x-hommik-now']).toBeUndefined();
    }
  },
);
it('ignores invalid clock headers on mutations', async () => {
  const response = await request(app)
    .post('/api/v1/auth/login')
    .set('X-Hommik-Now', 'invalid')
    .send({ email: 'missing-clock@hommik.test', password: 'Invalid-clock-password-17!' })
    .expect(401);
  expect(response.body.error.code).toBe('INVALID_CREDENTIALS');
  expect(response.headers['x-hommik-now']).toBeUndefined();
});
it('keeps session expiry on the real clock', async () => {
  const session = await db.session.findFirstOrThrow({ where: { userId } });
  await request(app)
    .get('/api/v1/auth/me')
    .set('Cookie', cookie)
    .set('X-Hommik-Now', '2100-01-01T00:00:00Z')
    .expect(200);
  try {
    await db.session.update({
      where: { id: session.id },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    await request(app)
      .get('/api/v1/auth/me')
      .set('Cookie', cookie)
      .set('X-Hommik-Now', '2000-01-01T00:00:00Z')
      .expect(401);
  } finally {
    await db.session.update({ where: { id: session.id }, data: { expiresAt: session.expiresAt } });
  }
});
it('computes holidays without persisting the selected future calendar', async () => {
  const count = await db.holiday.count({ where: { date: { startsWith: '2035-' } } });
  const response = await viewerRequest(app)
    .get('/api/v1/calendar/today')
    .set('X-Hommik-Now', '2035-12-24T07:30:00+02:00')
    .expect(200);
  expect(response.body.date).toBe('2035-12-24');
  expect(response.body.holidays[0].name).toBe('Jõululaupäev');
  expect(await db.holiday.count({ where: { date: { startsWith: '2035-' } } })).toBe(count);
});
it('replays the mock day without upstream calls, cache/history writes or publication', async () => {
  const date = '2026-12-24T16:30:00+02:00';
  const before = await Promise.all([
    db.electricityPrice.count(),
    db.streamMessage.count({ where: { type: 'electricity.published' } }),
  ]);
  const outbound = vi
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('No external clock requests.'));
  const response = await viewerRequest(app)
    .get('/api/v1/electricity?day=today')
    .set('X-Hommik-Now', date)
    .expect(200);
  expect(response.body.prices.length).toBe(96);
  expect(response.body.current.from).toBe(new Date(date).toISOString());
  expect(response.body.prices[0].from).toBe('2026-12-23T22:00:00.000Z');
  expect(response.body.prices.at(-1).to).toBe('2026-12-24T22:00:00.000Z');
  expect(response.body.cheapestWindow).not.toBeNull();
  expect(outbound).not.toHaveBeenCalled();
  expect(
    await Promise.all([
      db.electricityPrice.count(),
      db.streamMessage.count({ where: { type: 'electricity.published' } }),
    ]),
  ).toEqual(before);
  expect(
    await db.apiCache.findUnique({ where: { key: 'electricity:2026-12-23T22:00:00.000Z' } }),
  ).toBeNull();
});
it('uses the declared fixture publication time for tomorrow', async () => {
  const early = await viewerRequest(app)
    .get('/api/v1/electricity?day=tomorrow')
    .set('X-Hommik-Now', fixture.clock)
    .expect(200);
  expect(early.body).toMatchObject({
    available: false,
    prices: [],
    hourlyAverage: [],
    current: null,
    cheapestWindow: null,
  });
  const late = await viewerRequest(app)
    .get('/api/v1/electricity?day=tomorrow')
    .set('X-Hommik-Now', '2026-12-24T15:00:00+01:00')
    .expect(200);
  expect(late.body.available).toBe(true);
  expect(late.body.prices.length).toBe(96);
  expect(late.body.current).toBeNull();
});
it('does not substitute current tariffs for an unsupported future day', async () => {
  const response = await viewerRequest(app)
    .get('/api/v1/electricity')
    .set('X-Hommik-Now', '2099-12-24T16:00:00+02:00')
    .expect(503);
  expect(response.body.error.code).toBe('TARIFF_UNAVAILABLE');
});
it.each(fixture.dst)('builds consecutive DST slots for $hours hours', (entry) => {
  const from = DateTime.fromISO('2026-12-01T00:00:00Z');
  const reference = Array.from({ length: 96 }, (_, i) => ({
    from: from.plus({ minutes: i * 15 }).toJSDate(),
    to: from.plus({ minutes: (i + 1) * 15 }).toJSDate(),
    priceEurMwh: i,
  }));
  requestContext.run(
    { requestId: prefix, calendar: { timezone: 'Europe/Tallinn', now: Date.parse(entry.now) } },
    () => {
      const range = dayRange('today');
      const result = replayDailyCurve(reference, range.start, range.end);
      expect(range.start.toISOString()).toBe(entry.start);
      expect(range.end.toISOString()).toBe(entry.end);
      expect(result.rows).toHaveLength(entry.hours * 4);
      expect(new Set(result.rows.map((row) => +row.from)).size).toBe(result.rows.length);
      expect(
        result.rows.every(
          (row, i) =>
            +row.to - +row.from === 900000 && (i === 0 || +row.from === +result.rows[i - 1]!.to),
        ),
      ).toBe(true);
      expect(+calendarNow()).toBe(Date.parse(entry.now));
    },
  );
});
it('keeps clocked digests ephemeral and preserves real freshness timestamps', async () => {
  const before = await db.digest.count({ where: { userId } });
  const response = await request(app)
    .get('/api/v1/me/digest/today')
    .set('Cookie', cookie)
    .set('X-Hommik-Now', fixture.clock)
    .expect(200);
  expect(response.body.date).toBe('2026-12-24');
  expect(Date.now() - Date.parse(response.body.updatedAt)).toBeLessThan(10000);
  expect(await db.digest.count({ where: { userId } })).toBe(before);
});
it('separates clocked and ordinary display plans while keeping owner leases real', async () => {
  const feeds = [];
  for (const now of [fixture.clock, '2026-12-24T20:30:00+02:00', null]) {
    const query = request(app)
      .get(`/api/v1/devices/${deviceId}/feed`)
      .set('Authorization', 'Bearer ' + deviceToken);
    if (now) query.set('X-Hommik-Now', now);
    const response = await query.expect(200);
    const feed = deviceFeedSchema.parse(response.body);
    expect(Date.parse(feed.ownerLeaseExpiresAt) - Date.now()).toBeGreaterThan(23 * 3600000);
    feeds.push(feed);
  }
  expect(new Set(feeds.map((feed) => feed.planId)).size).toBe(3);
  expect(feeds[0]!.scenes[0]!.type).toBe('weather');
  expect(feeds[1]!.scenes[0]!.type).toBe('news');
  const plans = await db.devicePlan.findMany({ where: { deviceId } });
  expect(plans.filter((plan) => plan.cacheKey.includes(':clock:')).length).toBe(2);
  expect(plans.filter((plan) => !plan.cacheKey.includes(':clock:')).length).toBe(1);
}, 30000);
it('keeps private display calendars in the owner timezone during a canonical override', async () => {
  const now = '2026-12-24T07:45:00+02:00';
  const response = await request(app)
    .get(`/api/v1/devices/${deviceId}/feed?tz=Pacific%2FHonolulu`)
    .set('Authorization', 'Bearer ' + deviceToken)
    .set('Accept', CANONICAL_JSON)
    .set('X-Hommik-Now', now)
    .expect(200);
  expect(response.body.timezone).toBe('Pacific/Honolulu');
  const scene = response.body.data.scenes.find(
    (row: { type: string }) => row.type === 'electricity',
  );
  expect(scene.data.prices[0].from).toBe('2026-12-23T22:00:00.000Z');
  const native = await request(app)
    .get(`/api/v1/devices/${deviceId}/feed`)
    .set('Authorization', 'Bearer ' + deviceToken)
    .set('X-Hommik-Now', now)
    .expect(200);
  expect(native.body.planId).toBe(response.body.data.planId);
});
