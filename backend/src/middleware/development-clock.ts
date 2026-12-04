import type { RequestHandler } from 'express';
import { developmentNowSchema } from '../api/development-types.js';
import { developmentClockEnabled } from '../lib/development-clock.js';
import { requestContext } from '../lib/request-context.js';
import { ZONE } from '../lib/time.js';
export const developmentClock: RequestHandler = (req, res, next) => {
  if (!developmentClockEnabled() || req.method !== 'GET') return next();
  res.vary('X-Hommik-Now');
  const raw = req.headers['x-hommik-now'];
  if (raw === undefined) return next();
  const now = Date.parse(developmentNowSchema.parse(raw));
  const context = requestContext.getStore();
  if (context) {
    context.developmentClock = now;
    context.calendar = { ...context.calendar, timezone: context.calendar?.timezone ?? ZONE, now };
  }
  res.set('X-Hommik-Now', new Date(now).toISOString());
  next();
};
