import type { Request, Response } from 'express';
import { z } from 'zod';
import type { Endpoint } from '../schemas.js';
import { monetaryModel } from './money.js';
import { nativePageModel } from './pages.js';
import { serverErrorCodeSchema, apiErrorCatalog } from './error-catalog.js';
import { requestLanguage } from '../../lib/localization.js';
import { config } from '../../config.js';
import { calendarZone, timezoneSchema } from '../../lib/time.js';

export const CANONICAL_JSON = 'application/vnd.hommik.v2+json';
export const canonicalErrorSchema = z
  .object({
    error: z
      .object({
        code: serverErrorCodeSchema,
        message: z.string(),
        details: z.array(z.object({ path: z.string(), code: z.string() }).strict()).optional(),
        retryAfter: z.number().nonnegative().optional(),
      })
      .strict(),
  })
  .strict();
const instant = z.iso.datetime({ offset: true });
const metadata = {
  updatedAt: instant,
  stale: z.boolean(),
  locale: z.enum(['et', 'en', 'ru', 'lv', 'lt', 'fi']),
  timezone: timezoneSchema,
  source: z
    .object({ id: z.string(), type: z.enum(['derived', 'mock']), observedAt: instant.nullable() })
    .strict(),
};
export function wantsCanonical(req: { get(name: 'accept'): string | undefined }) {
  const accepts = (req.get('accept') ?? '')
    .toLowerCase()
    .split(',')
    .map((part) => {
      const [type, ...parameters] = part.trim().split(';');
      const raw = parameters.find((parameter) => parameter.trim().startsWith('q='));
      const quality = raw ? Number(raw.trim().slice(2)) : 1;
      return {
        type,
        quality: Number.isFinite(quality) && quality >= 0 && quality <= 1 ? quality : 0,
      };
    });
  const canonical = Math.max(
    0,
    ...accepts.filter((entry) => entry.type === CANONICAL_JSON).map((entry) => entry.quality),
  );
  const legacy = Math.max(
    0,
    ...accepts.filter((entry) => entry.type === 'application/json').map((entry) => entry.quality),
  );
  return canonical > 0 && canonical >= legacy;
}
export function supportsCanonical(endpoint: Endpoint) {
  return Boolean(
    endpoint.response &&
      !endpoint.binary &&
      !endpoint.stream &&
      !['/health', '/me/export'].includes(endpoint.path),
  );
}
const models = new WeakMap<Endpoint, ReturnType<typeof createModel>>();
function createModel(endpoint: Endpoint) {
  if (!endpoint.response || !supportsCanonical(endpoint))
    throw new Error('No canonical response for ' + endpoint.path);
  const monetary = monetaryModel(
    endpoint.method.toUpperCase() + ' ' + endpoint.path,
    endpoint.response,
  );
  const page = nativePageModel(endpoint.method.toUpperCase() + ' ' + endpoint.path, monetary);
  return { schema: z.object({ data: page.schema, ...metadata }).strict(), convert: page.convert };
}
export function canonicalModel(endpoint: Endpoint) {
  let model = models.get(endpoint);
  if (!model) {
    model = createModel(endpoint);
    models.set(endpoint, model);
  }
  return model;
}
const object = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
export function canonicalResponse(
  endpoint: Endpoint,
  validated: unknown,
  req: Request,
  res: Response,
) {
  const native = object(validated) ? validated : {},
    model = canonicalModel(endpoint);
  return model.schema.parse({
    data: model.convert(validated),
    updatedAt: instant.safeParse(native.updatedAt).success
      ? native.updatedAt
      : new Date().toISOString(),
    stale: native.stale === true,
    locale: requestLanguage(req, res),
    timezone: calendarZone(),
    source: {
      id: 'hommik:' + endpoint.path.split('/')[1],
      type: config.MOCK_MODE ? 'mock' : 'derived',
      observedAt: instant.safeParse(native.observedAt).success ? native.observedAt : null,
    },
  });
}
export function canonicalError(body: unknown, res: Response): unknown {
  const parsed = canonicalErrorSchema.safeParse(body);
  if (
    !parsed.success ||
    !apiErrorCatalog[parsed.data.error.code].httpStatuses.includes(res.statusCode)
  ) {
    res.status(500);
    return {
      error: { code: 'RESPONSE_SCHEMA_ERROR', message: 'Unexpected response from the server.' },
    };
  }
  const seconds = Number(res.get('retry-after'));
  if (res.get('retry-after') && Number.isFinite(seconds) && seconds >= 0)
    parsed.data.error.retryAfter = seconds;
  return parsed.data;
}
