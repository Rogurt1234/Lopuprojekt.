import type { Request, Response, RequestHandler } from 'express';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import type { Endpoint } from '../schemas.js';
import type { Model } from './pages.js';
import specification from './catalogues.json' with { type: 'json' };
import { config } from '../../config.js';
import { requestContext } from '../../lib/request-context.js';
import { calendarZone } from '../../lib/time.js';
import { requestLanguage } from '../../lib/localization.js';
import { CursorInputError } from '../../lib/cursor-error.js';
import { wantsCanonical } from './negotiation.js';

const policies = z
  .record(
    z.string(),
    z.object({ field: z.string().min(1), identity: z.array(z.string().min(1)).min(1) }).strict(),
  )
  .parse(specification.catalogues);
export const cataloguePageQuery = z.object({
  cursor: z.string().min(1).max(512).optional(),
  pageSize: z.coerce.number().int().min(1).max(200).default(50),
});
const ttl = 10 * 60000,
  hash = z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  payloadSchema = z
    .object({
      field: z.string().min(1).max(100),
      offset: z.number().int().min(1).max(1000000),
      expires: z.number().int().positive(),
      scope: hash,
      view: hash,
    })
    .strict();
type Payload = z.infer<typeof payloadSchema>;
const object = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const mac = (purpose: string, value: string) =>
  createHmac('sha256', config.SESSION_SECRET)
    .update('hommik:catalogue:v1:' + purpose + '\0' + value)
    .digest('base64url');
function equal(left: string, right: string) {
  const a = Buffer.from(left),
    b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
function invalid(): never {
  throw new CursorInputError(
    'INVALID_CURSOR',
    'The catalogue cursor cannot be verified; refresh the first page.',
  );
}
function expired(): never {
  throw new CursorInputError(
    'CURSOR_EXPIRED',
    'The catalogue view changed or expired; refresh the first page.',
  );
}
function decode(cursor: string): Payload {
  const parts = cursor.split('.');
  if (
    parts.length !== 3 ||
    parts[0] !== 'cv1' ||
    !parts[1] ||
    parts[1].length > 450 ||
    !hash.safeParse(parts[2]).success ||
    !equal(mac('token', parts[1]), parts[2]!)
  )
    return invalid();
  try {
    const value = payloadSchema.safeParse(
      JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')),
    );
    return value.success ? value.data : invalid();
  } catch {
    return invalid();
  }
}
function encode(payload: Payload) {
  const value = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return 'cv1.' + value + '.' + mac('token', value);
}
function identity(row: unknown, paths: string[]) {
  return paths.map((path) => {
    let value = row;
    for (const key of path.split('.')) value = object(value) ? value[key] : undefined;
    return value ?? null;
  });
}
function binding(req: Request, res: Response, operation: string, field: string) {
  const at = req.originalUrl.indexOf('?'),
    path = at < 0 ? req.originalUrl : req.originalUrl.slice(0, at),
    parameters = new URLSearchParams(at < 0 ? '' : req.originalUrl.slice(at + 1));
  parameters.delete('cursor');
  parameters.delete('pageSize');
  parameters.sort();
  const cookies: unknown = req.cookies,
    guest =
      object(cookies) && typeof cookies.hommik_guest === 'string' ? cookies.hommik_guest : null,
    actor = req.device
      ? ['device', req.device.id, req.device.generation, req.device.ownerId]
      : req.user
        ? ['user', req.user.id, req.sessionId, req.role]
        : ['public', guest ? mac('guest', guest) : null];
  return mac(
    'scope',
    JSON.stringify([
      operation,
      field,
      path,
      parameters.toString(),
      actor,
      calendarZone(),
      requestLanguage(req, res),
    ]),
  );
}
export function cataloguePolicy(operation: string) {
  return policies[operation];
}
export function createCatalogueQueries(endpoints: Endpoint[]): RequestHandler {
  const routes = new Map(
    endpoints
      .filter((endpoint) => cataloguePolicy(endpoint.method.toUpperCase() + ' ' + endpoint.path))
      .map((endpoint) => [endpoint.method.toUpperCase() + ' ' + endpoint.path, endpoint]),
  );
  return (req, res, next) => {
    const key = req.method + ' ' + req.path.replace(/\/$/, ''),
      endpoint = routes.get(key),
      policy = policies[key];
    if (!endpoint || !policy || !wantsCanonical(req)) return next();
    const query = cataloguePageQuery.parse(req.query),
      frame = {
        operation: key,
        field: policy.field,
        cursor: query.cursor,
        pageSize: query.pageSize,
        scope: binding(req, res, key, policy.field),
      },
      at = req.url.indexOf('?'),
      path = at < 0 ? req.url : req.url.slice(0, at),
      parameters = new URLSearchParams(at < 0 ? '' : req.url.slice(at + 1));
    parameters.delete('cursor');
    parameters.delete('pageSize');
    const search = parameters.toString();
    req.url = path + (search ? '?' + search : '');
    const context = requestContext.getStore();
    if (context) {
      context.catalogue = frame;
      next();
    } else requestContext.run({ requestId: randomUUID(), catalogue: frame }, next);
  };
}
export function cataloguePageModel(operation: string, base: Model): Model {
  const policy = policies[operation];
  if (!policy) return base;
  if (
    !(base.schema instanceof z.ZodObject) ||
    !(base.schema.shape[policy.field] instanceof z.ZodArray) ||
    base.schema.shape.nextCursor ||
    (policy.field !== 'items' && base.schema.shape.items)
  )
    throw new Error('Invalid catalogue policy: ' + operation);
  const shape: { -readonly [Key in keyof z.ZodRawShape]: z.ZodRawShape[Key] } = {
    ...base.schema.shape,
    items: base.schema.shape[policy.field],
    nextCursor: z.string().min(1).max(512).nullable(),
  };
  if (policy.field !== 'items') delete shape[policy.field];
  return {
    schema: z.object(shape).strict(),
    convert(validated) {
      const value = base.convert(validated);
      if (!object(value)) throw new Error('Invalid catalogue collection');
      const rows = value[policy.field];
      if (!Array.isArray(rows)) throw new Error('Invalid catalogue collection');
      const context = requestContext.getStore()?.catalogue,
        frame = context?.operation === operation ? context : undefined,
        pageSize = frame?.pageSize ?? 50,
        view = mac('view', JSON.stringify(rows.map((row) => identity(row, policy.identity))));
      let offset = 0;
      if (frame?.cursor) {
        const payload = decode(frame.cursor);
        if (
          payload.expires <= Date.now() ||
          !equal(payload.scope, frame.scope) ||
          !equal(payload.view, view)
        )
          return expired();
        if (payload.field !== policy.field || payload.offset >= rows.length) return invalid();
        offset = payload.offset;
      }
      const end = Math.min(rows.length, offset + pageSize),
        output: Record<string, unknown> = {
          ...value,
          items: rows.slice(offset, end),
          nextCursor: null,
        };
      if (policy.field !== 'items') delete output[policy.field];
      if (end < rows.length) {
        if (!frame) throw new Error('Catalogue cursor context is missing');
        output.nextCursor = encode({
          field: policy.field,
          offset: end,
          expires: Date.now() + ttl,
          scope: frame.scope,
          view,
        });
      }
      return output;
    },
  };
}
export function assertCataloguePolicies(endpoints: Endpoint[]) {
  for (const [operation, policy] of Object.entries(policies)) {
    const endpoint = endpoints.find(
      (row) => row.method.toUpperCase() + ' ' + row.path === operation,
    );
    if (!endpoint?.response) throw new Error('Obsolete catalogue policy: ' + operation);
    const schema = z.toJSONSchema(endpoint.response, { target: 'draft-2020-12' }),
      field = schema.properties?.[policy.field];
    if (!object(field) || field.type !== 'array' || !object(field.items))
      throw new Error('Invalid catalogue field: ' + operation);
    for (const identity of policy.identity) {
      let node: unknown = field.items;
      for (const key of identity.split('.'))
        node = object(node) && object(node.properties) ? node.properties[key] : undefined;
      if (!node) throw new Error('Invalid catalogue identity: ' + operation + ' ' + identity);
    }
  }
  return Object.keys(policies).length;
}
