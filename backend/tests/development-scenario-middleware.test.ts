import express, { type Request, type Response } from 'express';
import { EventEmitter } from 'node:events';
import request from 'supertest';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { config } from '../src/config.js';
import { developmentClock } from '../src/middleware/development-clock.js';
import { developmentScenarios } from '../src/middleware/development-scenarios.js';
import { readBudget } from '../src/middleware/read-budget.js';
import { requestContext } from '../src/lib/request-context.js';
import { activeScenario } from '../src/lib/development-controls.js';
import { calendarNow } from '../src/lib/time.js';
import { errorHandler } from '../src/lib/errors.js';
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
beforeEach(() => {
  config.MOCK_MODE = true;
  config.NODE_ENV = 'test';
});
afterEach(() => {
  Object.assign(config, initial);
  vi.restoreAllMocks();
  vi.useRealTimers();
});
function middlewareHarness() {
  const app = express();
  app.use((_req, _res, next) =>
    requestContext.run(
      { requestId: 'scenario-middleware-test', deadlineAt: Date.now() + 250 },
      next,
    ),
  );
  app.use('/api/v1', developmentClock, developmentScenarios);
  app.use(readBudget);
  app.use((req, res) =>
    res.json({
      scenario: activeScenario() ?? null,
      clock: requestContext.getStore()?.developmentClock ?? null,
      hour: calendarNow().hour,
      remaining: requestContext.getStore()!.deadlineAt! - Date.now(),
      query: req.query,
    }),
  );
  app.use(errorHandler);
  return app;
}
it('selects a declared read state and keeps following requests separate', async () => {
  const app = middlewareHarness();
  const selected = await request(app)
    .get('/api/v1/news')
    .set('X-Hommik-Scenario', 'stale')
    .expect(200);
  expect(selected.body.scenario).toBe('stale');
  expect(selected.headers['x-hommik-scenario']).toBe('stale');
  expect(selected.headers.vary).toContain('X-Hommik-Scenario');
  const ordinary = await request(app).get('/api/v1/news').expect(200);
  expect(ordinary.body.scenario).toBeNull();
  expect(ordinary.headers['x-hommik-scenario']).toBeUndefined();
});
it('strips the SSE scenario query and preserves ordinary query parameters', async () => {
  const response = await request(middlewareHarness())
    .get('/api/v1/stream?symbols=AAPL&scenario=stale&zoom=3')
    .expect(200);
  expect(response.body.scenario).toBe('stale');
  expect(response.body.query).toEqual({ symbols: 'AAPL', zoom: '3' });
});
it.each([
  ['/api/v1/news', 'unknown'],
  ['/api/v1/stream?scenario=empty', 'stale'],
  ['/api/v1/stream?scenario=stale&scenario=empty', undefined],
] as const)('rejects invalid or conflicting enabled selection %s', async (path, header) => {
  const query = request(middlewareHarness()).get(path);
  if (header) query.set('X-Hommik-Scenario', header);
  const response = await query.expect(400);
  expect(response.body.error.code).toBe('VALIDATION_ERROR');
});
it('leaves mutation controls and unsupported resource states inactive', async () => {
  const app = middlewareHarness();
  const write = await request(app)
    .post('/api/v1/news')
    .set('X-Hommik-Scenario', 'unknown')
    .set('X-Hommik-Now', 'invalid')
    .expect(200);
  expect(write.body).toMatchObject({ scenario: null, clock: null });
  expect(write.headers['x-hommik-scenario']).toBeUndefined();
  const unsupported = await request(app)
    .get('/api/v1/me/energy-settings')
    .set('X-Hommik-Scenario', 'offline-device')
    .expect(200);
  expect(unsupported.body.scenario).toBeNull();
  expect(unsupported.headers['x-hommik-scenario']).toBe('offline-device');
});
it.each(['real', 'production'] as const)(
  'ignores invalid controls and strips the SSE query in %s mode',
  async (mode) => {
    if (mode === 'real') config.MOCK_MODE = false;
    else config.NODE_ENV = 'production';
    const response = await request(middlewareHarness())
      .get('/api/v1/stream?symbols=AAPL&scenario=unknown&scenario=invalid')
      .set('X-Hommik-Scenario', 'unknown')
      .set('X-Hommik-Now', 'invalid')
      .expect(200);
    expect(response.body).toMatchObject({
      scenario: null,
      clock: null,
      query: { symbols: 'AAPL' },
    });
    expect(response.headers['x-hommik-scenario']).toBeUndefined();
  },
);
it('keeps health and privacy-export controls inactive', async () => {
  for (const path of ['/api/v1/health', '/api/v1/me/export']) {
    const response = await request(middlewareHarness())
      .get(path)
      .set('X-Hommik-Scenario', 'error-upstream')
      .expect(200);
    expect(response.body.scenario).toBeNull();
  }
});
it('uses a default night clock and preserves an explicitly selected clock', async () => {
  const app = middlewareHarness();
  const implicit = await request(app)
    .get('/api/v1/devices/fixture/display-settings')
    .set('X-Hommik-Scenario', 'night-mode')
    .expect(200);
  expect(implicit.body.scenario).toBe('night-mode');
  expect(implicit.body.hour).toBe(23);
  expect(implicit.headers['x-hommik-now']).toBe(new Date(implicit.body.clock).toISOString());
  const explicit = await request(app)
    .get('/api/v1/devices/fixture/display-settings')
    .set('X-Hommik-Scenario', 'night-mode')
    .set('X-Hommik-Now', '2026-12-24T07:30:00+02:00')
    .expect(200);
  expect(explicit.body.hour).toBe(7);
});
it('delays an eligible read for three seconds while retaining its application budget', async () => {
  const started = performance.now();
  const response = await request(middlewareHarness())
    .get('/api/v1/news')
    .set('X-Hommik-Scenario', 'slow')
    .expect(200);
  expect(performance.now() - started).toBeGreaterThanOrEqual(2850);
  expect(response.body.remaining).toBeGreaterThan(0);
});
it('clears the injected timer and listeners when an awaiting client disconnects', async () => {
  vi.useFakeTimers();
  const req = Object.assign(new EventEmitter(), {
    method: 'GET',
    baseUrl: '/api/v1',
    path: '/news',
    url: '/news',
    headers: { 'x-hommik-scenario': 'slow' },
  }) as unknown as Request;
  const res = Object.assign(new EventEmitter(), {
    set: vi.fn(),
    vary: vi.fn(),
    writableEnded: false,
    destroyed: false,
  }) as unknown as Response;
  const next = vi.fn();
  const baseline = vi.getTimerCount();
  requestContext.run(
    { requestId: 'scenario-cancellation-test', deadlineAt: Date.now() + 250 },
    () => developmentScenarios(req, res, next),
  );
  expect(vi.getTimerCount()).toBe(baseline + 1);
  req.emit('aborted');
  expect(vi.getTimerCount()).toBe(baseline);
  expect(req.listenerCount('aborted')).toBe(0);
  expect(res.listenerCount('close')).toBe(0);
  vi.advanceTimersByTime(3100);
  expect(next).not.toHaveBeenCalled();
});
