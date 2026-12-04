import type { RequestHandler } from 'express';
import { DateTime } from 'luxon';
import { z } from 'zod';
import { developmentScenarioSchema } from '../api/development-types.js';
import { developmentPolicyForPath } from '../api/development-policy.js';
import { developmentClockEnabled, developmentClockNow } from '../lib/development-clock.js';
import { requestContext } from '../lib/request-context.js';
import { ZONE } from '../lib/time.js';
const selection = z
  .object({
    header: developmentScenarioSchema.optional(),
    query: developmentScenarioSchema.optional(),
  })
  .refine(
    (value) => !value.header || !value.query || value.header === value.query,
    'Scenario header and query must agree.',
  );
const SLOW_MS = 3000;
export const developmentScenarios: RequestHandler = (req, res, next) => {
  const path = req.baseUrl + req.path;
  let query: unknown;
  if (req.method === 'GET' && path === '/api/v1/stream') {
    const index = req.url.indexOf('?');
    const pathname = index < 0 ? req.url : req.url.slice(0, index);
    const parameters = new URLSearchParams(index < 0 ? '' : req.url.slice(index + 1));
    const values = parameters.getAll('scenario');
    query = values.length > 1 ? values : values[0];
    parameters.delete('scenario');
    const search = parameters.toString();
    req.url = pathname + (search ? '?' + search : '');
  }
  if (!developmentClockEnabled() || req.method !== 'GET' || path === '/api/v1/health')
    return next();
  res.vary('X-Hommik-Scenario');
  const input = selection.parse({ header: req.headers['x-hommik-scenario'], query });
  const scenario = input.header ?? input.query;
  if (!scenario) return next();
  res.set('X-Hommik-Scenario', scenario);
  const policy = developmentPolicyForPath(req.method, path);
  if (!policy?.scenarios.includes(scenario)) return next();
  const context = requestContext.getStore();
  if (context) context.developmentScenario = scenario;
  if (scenario === 'night-mode' && developmentClockNow() === undefined && context) {
    const now = DateTime.now()
      .setZone(ZONE)
      .set({ hour: 23, minute: 30, second: 0, millisecond: 0 })
      .toMillis();
    context.developmentClock = now;
    context.calendar = { ...context.calendar, timezone: context.calendar?.timezone ?? ZONE, now };
    res.set('X-Hommik-Now', new Date(now).toISOString());
    res.vary('X-Hommik-Now');
  }
  if (scenario !== 'slow') return next();
  if (context?.deadlineAt) context.deadlineAt += SLOW_MS;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const cleanup = () => {
    clearTimeout(timer);
    req.off('aborted', cleanup);
    res.off('close', cleanup);
  };
  timer = setTimeout(() => {
    cleanup();
    if (!res.writableEnded && !res.destroyed) next();
  }, SLOW_MS);
  timer.unref();
  req.once('aborted', cleanup);
  res.once('close', cleanup);
};
