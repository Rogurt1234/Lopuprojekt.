import type { RequestHandler } from 'express';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { wantsCanonical } from '../api/conventions/representation.js';
import { timezoneSchema, ZONE } from '../lib/time.js';
import { requestContext } from '../lib/request-context.js';
import { requestPreferences } from '../services/request-energy.js';
import { requestUiLocale, uiLocaleSchema } from '../lib/ui-locale.js';
import type { Endpoint } from '../api/schemas.js';
import { compileEndpointMatcher } from '../api/endpoint-matcher.js';

let matchEndpoint = compileEndpointMatcher<Endpoint>([]);
export function configurePresentationQueries(endpoints: Endpoint[]) {
  matchEndpoint = compileEndpointMatcher(endpoints);
}

const location = z.object({ location: z.object({ timezone: timezoneSchema }) });
export function preferenceTimezone(document: unknown) {
  return location.safeParse(document).data?.location.timezone;
}
export const presentationContext: RequestHandler = async (req, res, next) => {
  if (!wantsCanonical(req)) return next();
  const query = z
    .object({ tz: timezoneSchema.optional(), lang: uiLocaleSchema.optional() })
    .parse(req.query);
  const document: unknown =
    res.locals.formatDocument ??
    (!req.user && !req.device ? await requestPreferences(req) : undefined);
  const timezone = query.tz ?? preferenceTimezone(document) ?? ZONE;
  if (!res.locals.language && res.locals.formatLanguage)
    res.locals.language = res.locals.formatLanguage;
  const locale = requestUiLocale(req, res);
  const endpoint = matchEndpoint(req.method, req.path),
    nativeLang =
      endpoint?.query instanceof z.ZodObject
        ? (endpoint.query.shape.lang as z.ZodType | undefined)
        : undefined,
    content = z.object({ contentLanguage: nativeLang ?? z.never().optional() }).parse(req.query);
  const separator = req.url.indexOf('?'),
    path = separator < 0 ? req.url : req.url.slice(0, separator),
    parameters = new URLSearchParams(separator < 0 ? '' : req.url.slice(separator + 1));
  parameters.delete('tz');
  parameters.delete('lang');
  parameters.delete('contentLanguage');
  if (nativeLang && typeof content.contentLanguage === 'string')
    parameters.set('lang', content.contentLanguage);
  const search = parameters.toString();
  req.url = path + (search ? '?' + search : '');
  const context = requestContext.getStore();
  if (context) {
    context.calendar = { ...context.calendar, timezone };
    context.locale = locale;
    next();
  } else requestContext.run({ requestId: randomUUID(), calendar: { timezone }, locale }, next);
};
