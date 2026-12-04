import type { RequestHandler } from 'express';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { wantsCanonical } from '../api/conventions/representation.js';
import { timezoneSchema, ZONE } from '../lib/time.js';
import { requestContext } from '../lib/request-context.js';
import { guestPreferences } from '../services/request-energy.js';

const location = z.object({ location: z.object({ timezone: timezoneSchema }) });
export function preferenceTimezone(document: unknown) {
  return location.safeParse(document).data?.location.timezone;
}
export const presentationContext: RequestHandler = async (req, res, next) => {
  if (!wantsCanonical(req)) return next();
  const query = z.object({ tz: timezoneSchema.optional() }).parse(req.query);
  const document: unknown =
    res.locals.formatDocument ??
    (!req.user && !req.device ? await guestPreferences(req) : undefined);
  const timezone = query.tz ?? preferenceTimezone(document) ?? ZONE;
  if (!res.locals.language && res.locals.formatLanguage)
    res.locals.language = res.locals.formatLanguage;
  const separator = req.url.indexOf('?'),
    path = separator < 0 ? req.url : req.url.slice(0, separator),
    parameters = new URLSearchParams(separator < 0 ? '' : req.url.slice(separator + 1));
  parameters.delete('tz');
  const search = parameters.toString();
  req.url = path + (search ? '?' + search : '');
  const context = requestContext.getStore();
  if (context) {
    context.calendar = { timezone };
    next();
  } else requestContext.run({ requestId: randomUUID(), calendar: { timezone } }, next);
};
