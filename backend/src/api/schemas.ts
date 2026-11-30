import { articleSchema } from './article.js';
import { v3Endpoints, eventSchema } from './v3-schemas.js';
import { configureSceneSchemas, newsSceneDataSchema } from './device-types.js';
import { v4Endpoints } from './v4-schemas.js';
import { v5Endpoints } from './v5-schemas.js';
import { v6Endpoints } from './v6-schemas.js';
import { v7Endpoints } from './v7-schemas.js';
import {
  userSchema,
  preferencesDocumentSchema,
  preferencesPatchSchema,
} from './preferences-types.js';
import { strongPassword } from '../services/account-security.js';
import {
  finalSlotSchema,
  finalWindowSchema,
  energySettingsSchema,
  fixedCostsSchema,
  breakdownSchema,
} from './energy-types.js';
import { notificationSchema, sourceHealthSchema } from './v4-types.js';
import { z } from 'zod';
import type { RequestHandler } from 'express';
import { logger } from '../logger.js';
import { AppError } from '../lib/errors.js';
import { panelSchema, topicSchema } from '../validation.js';
const object = <T extends z.ZodRawShape>(shape: T) => z.object(shape).strict();
const timestamp = z.iso.datetime({ offset: true }),
  date = z.iso.date(),
  number = z.number(),
  text = z.string(),
  nullableNumber = number.nullable();
const meta = { updatedAt: timestamp, stale: z.boolean() };
export const errorResponseSchema = object({ error: object({ code: text, message: text }) });
const city = object({ id: text, name: text, lat: number, lon: number });
const region = z.enum(['ee', 'world']),
  category = z.enum(['politics', 'economy', 'tech', 'science', 'sport', 'culture', 'world']);
const panels = z.array(panelSchema);
const user = userSchema;
const article = articleSchema;

const averages = {
  avgPriceEurMwh: number,
  avgPriceCentsKwh: number,
  avgPriceCentsKwhWithVat: number,
};
const window = object({
  hours: number,
  from: timestamp,
  to: timestamp,
  avgPrice: number,
  ...averages,
  avgFinalCentsKwh: number.optional(),
  avgBreakdown: breakdownSchema.optional(),
});
const quote = object({
  symbol: text,
  name: text,
  exchange: text,
  price: number,
  currency: text,
  change: number,
  changePct: number,
  sparkline: z.array(number),
});
const instrument = object({
  symbol: text,
  name: text,
  exchange: text,
  currency: text,
  kind: z.enum(['stock', 'etf', 'index', 'crypto', 'commodity']),
  providerSymbol: text,
  active: z.boolean(),
});
const candle = object({
  time: timestamp,
  open: number,
  high: number,
  low: number,
  close: number,
  volume: nullableNumber,
});
const air = object({
  pm25: nullableNumber,
  pm10: nullableNumber,
  europeanAqi: nullableNumber,
  alderPollen: nullableNumber,
  birchPollen: nullableNumber,
  grassPollen: nullableNumber,
  available: z.boolean(),
  stale: z.boolean(),
});
const warning = object({
  id: text,
  title: text,
  description: text,
  from: timestamp.nullable(),
  to: timestamp.nullable(),
  severity: text,
});
const extras = object({
  airQuality: air,
  sun: object({
    sunrise: timestamp,
    sunset: timestamp,
    dayLengthMinutes: number,
    uvIndexMax: nullableNumber,
  }),
  warnings: z.array(warning),
  warningsAvailable: z.boolean(),
  stale: z.boolean(),
});
const conditions = object({
  tempC: number,
  feelsLikeC: number,
  windMs: number,
  windDir: number,
  precipMm: number,
  code: number,
  description: text,
});
const weather = object({
  city,
  current: conditions,
  hourly: z.array(object({ time: timestamp, tempC: number, precipProb: number, code: number })),
  daily: z.array(
    object({
      date,
      minC: number,
      maxC: number,
      precipMm: number,
      code: number,
      sunrise: timestamp,
      sunset: timestamp,
    }),
  ),
  extras,
  ...meta,
});
const story = object({
  id: text,
  title: text,
  lead: article,
  articles: z.array(article),
  outletCount: number,
  updatedAt: timestamp,
});
const preferences = preferencesDocumentSchema;
const stop = object({ id: text, name: text, lat: number, lon: number, code: text.nullable() });
const holiday = object({ date, name: text, nameEn: text });
const alert = object({
  id: text,
  thresholdCentsKwhWithVat: number,
  enabled: z.boolean(),
  createdAt: timestamp,
});
const notification = notificationSchema;
export const healthSchema = object({
  dataSources: z.array(sourceHealthSchema),
  mode: z.enum(['real', 'mock']),
  jobsEnabled: z.boolean(),
  status: z.enum(['ok', 'degraded']),
  database: z.enum(['ok', 'error']),
  upstreams: z.array(
    object({
      name: text,
      status: z.enum(['ok', 'stale', 'unknown']),
      lastSuccessAt: timestamp.nullable(),
    }),
  ),
  lastSuccessfulJobAt: timestamp.nullable(),
});
const holdingInput = object({
  symbol: text.min(1),
  quantity: number.positive().max(1e12),
  buyPrice: number.nonnegative().max(1e12),
  currency: z.enum(['EUR', 'USD', 'GBP', 'SEK', 'NOK', 'PLN']),
  boughtAt: date,
});
const holding = holdingInput.extend({ id: text });
const valuedHolding = holding.extend({
  currentPrice: nullableNumber,
  currentValueEur: nullableNumber,
  costEur: nullableNumber,
  profitLossEur: nullableNumber,
  profitLossPct: nullableNumber,
  allocationPct: nullableNumber,
});
const stat = object({
  avgPriceEurMwh: number,
  minPriceEurMwh: number,
  maxPriceEurMwh: number,
  avgPriceCentsKwhWithVat: number,
  slotCount: number,
  coveragePct: number,
});
const costWindow = object({
  from: timestamp,
  to: timestamp,
  avgPriceEurMwh: number,
  avgPriceCentsKwhWithVat: number,
  costEur: number,
  costEurWithVat: number,
});
export type Endpoint = {
  method: 'get' | 'post' | 'put' | 'patch' | 'delete';
  path: string;
  response?: z.ZodType;
  body?: z.ZodType;
  query?: z.ZodType;
  status?: number;
  auth?: boolean;
  admin?: boolean;
  stream?: boolean;
};
const empty = object({}),
  limit = z.coerce.number().int().min(1).max(100).optional(),
  day = z.enum(['today', 'tomorrow']).optional();
export const endpoints: Endpoint[] = [
  ...v7Endpoints,
  ...v6Endpoints,
  ...v5Endpoints,
  ...v4Endpoints,
  ...v3Endpoints,
  {
    method: 'get',
    path: '/admin/feeds',
    auth: true,
    admin: true,
    response: object({
      feeds: z.array(
        object({
          id: text,
          name: text,
          feedUrl: text,
          active: z.boolean(),
          language: z.enum(['et', 'en']),
          region,
          category,
          lastAttemptAt: timestamp.nullable(),
          lastSuccessAt: timestamp.nullable(),
          lastError: text.nullable(),
          lastErrorAt: timestamp.nullable(),
          newArticles24h: number,
          newestArticleAt: timestamp.nullable(),
          upstreamNewestAt: timestamp.nullable(),
          lagging: z.boolean(),
        }),
      ),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/me/news-filters',
    auth: true,
    response: object({
      filters: z.array(
        object({
          id: text,
          kind: z.enum(['source', 'category', 'keyword']),
          value: text,
          createdAt: timestamp,
        }),
      ),
    }),
  },
  {
    method: 'post',
    path: '/me/news-filters',
    auth: true,
    status: 201,
    body: object({
      kind: z.enum(['source', 'category', 'keyword']),
      value: text.trim().min(2).max(100),
    }),
    response: object({
      filter: object({
        id: text,
        kind: z.enum(['source', 'category', 'keyword']),
        value: text,
        createdAt: timestamp,
      }),
    }),
  },
  { method: 'delete', path: '/me/news-filters/:id', auth: true, status: 204 },
  {
    method: 'get',
    path: '/dashboard',
    response: object({ layout: panels, city, sources: z.array(text), watchlist: z.array(text) }),
  },
  {
    method: 'get',
    path: '/news',
    query: object({
      source: text.optional(),
      topic: topicSchema.optional(),
      sort: z.enum(['top', 'latest']).optional(),
      region: region.optional(),
      category: category.optional(),
      cursor: text.optional(),
      limit,
    }),
    response: object({ items: z.array(article), nextCursor: text.nullable(), ...meta }),
  },
  {
    method: 'get',
    path: '/news/sources',
    response: object({
      sources: z.array(
        object({ id: text, name: text, language: z.enum(['et', 'en']), region, category }),
      ),
    }),
  },
  {
    method: 'get',
    path: '/news/stories',
    query: object({ limit, region: region.optional() }),
    response: object({ stories: z.array(story), ...meta }),
  },
  {
    method: 'get',
    path: '/news/trending',
    response: object({
      topics: z.array(
        object({ keyword: text, count: number, baselineDaily: number, growthPct: number }),
      ),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/search',
    query: object({
      q: text.min(1).max(200),
      from: date.optional(),
      to: date.optional(),
      source: text.optional(),
      limit,
    }),
    response: object({ items: z.array(article), total: number, ...meta }),
  },
  { method: 'get', path: '/weather', query: object({ city: text.optional() }), response: weather },
  {
    method: 'get',
    path: '/weather/compare',
    query: object({ cities: text.min(1).max(260) }),
    response: object({
      cities: z.array(
        object({
          city,
          current: conditions.nullable(),
          extras: extras.nullable(),
          error: text.nullable(),
        }),
      ),
      ...meta,
    }),
  },
  { method: 'get', path: '/cities', response: object({ cities: z.array(city) }) },
  {
    method: 'get',
    path: '/electricity',
    query: object({ day }),
    response: object({
      area: z.literal('ee'),
      unit: z.literal('EUR/MWh'),
      resolutionMinutes: z.union([z.literal(15), z.literal(60)]),
      vatRate: number,
      current: finalSlotSchema.nullable(),
      prices: z.array(finalSlotSchema),
      hourlyAverage: z.array(finalSlotSchema),
      cheapestWindow: finalWindowSchema.nullable(),
      energySettings: energySettingsSchema,
      monthlyFixedCosts: fixedCostsSchema,
      available: z.boolean(),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/electricity/window',
    query: object({ day, hours: z.coerce.number().int().min(1).max(24).optional() }),
    response: object({
      from: timestamp,
      to: timestamp,
      avgPrice: number,
      ...averages,
      avgFinalCentsKwh: number,
      avgBreakdown: breakdownSchema,
    }),
  },
  {
    method: 'get',
    path: '/electricity/appliances',
    response: object({
      appliances: z.array(
        object({ id: text, name: text, nameEn: text, kwh: number, durationMinutes: number }),
      ),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/electricity/cost',
    query: object({
      day,
      kwh: z.coerce.number().positive().max(1000),
      durationMinutes: z.coerce.number().int().min(15).max(1440).multipleOf(15),
    }),
    response: object({
      kwh: number,
      durationMinutes: number,
      vatRate: number,
      now: costWindow.nullable(),
      cheapest: costWindow.nullable(),
      mostExpensive: costWindow.nullable(),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/electricity/stats',
    query: object({ period: z.enum(['day', 'week', 'month']).optional() }),
    response: object({
      period: text,
      from: timestamp,
      to: timestamp,
      current: stat.nullable(),
      previousYear: stat.nullable(),
      changePct: nullableNumber,
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/markets',
    query: object({ symbols: text.max(2200).optional() }),
    response: object({ quotes: z.array(quote), ...meta }),
  },
  {
    method: 'get',
    path: '/markets/search',
    query: object({ q: text.max(100).optional() }),
    response: object({ instruments: z.array(instrument), ...meta }),
  },
  {
    method: 'get',
    path: '/markets/:symbol',
    query: object({ range: z.enum(['intraday', '1M', '6M', '1Y', '5Y']).optional() }),
    response: object({
      instrument,
      quote: quote.nullable(),
      range: text,
      history: z.array(candle),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/currency',
    response: object({
      base: z.literal('EUR'),
      rates: z.array(object({ code: text, rate: number, changePct: number })),
      date,
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/currency/convert',
    query: object({
      from: text.optional(),
      to: text.optional(),
      amount: z.coerce.number().min(-1e12).max(1e12).optional(),
    }),
    response: object({
      from: text,
      to: text,
      amount: number,
      rate: number,
      convertedAmount: number,
      date,
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/currency/history',
    query: object({
      code: text.optional(),
      days: z.coerce.number().int().min(1).max(1826).optional(),
    }),
    response: object({
      base: z.literal('EUR'),
      code: text,
      history: z.array(object({ date, rate: number })),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/nameday',
    query: object({ date: date.optional() }),
    response: object({ date, names: z.array(text) }),
  },
  {
    method: 'get',
    path: '/calendar/today',
    query: object({ date: date.optional() }),
    response: object({
      date,
      names: z.array(text),
      holidays: z.array(holiday),
      nextHoliday: holiday,
      daysUntilNextHoliday: number,
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/transport/stops',
    query: object({ q: text.max(100).optional() }),
    response: object({ stops: z.array(stop), ...meta }),
  },
  {
    method: 'get',
    path: '/transport/departures',
    query: object({ stopId: text.regex(/^\d{1,12}$/) }),
    response: object({
      stop,
      departures: z.array(
        object({
          route: text,
          mode: text,
          destination: text,
          scheduledAt: timestamp,
          expectedAt: timestamp,
          delaySeconds: number,
          realtime: z.boolean(),
        }),
      ),
      ...meta,
    }),
  },
  {
    method: 'get',
    path: '/push/key',
    response: object({ enabled: z.boolean(), publicKey: text.nullable() }),
  },
  {
    method: 'post',
    path: '/auth/register',
    status: 201,
    body: object({
      email: z.email().max(254),
      password: strongPassword,
      displayName: text.min(1).max(80),
      guestSessionId: text.optional(),
    }),
    response: object({ user, redirectTo: z.enum(['/', '/alusta']) }),
  },
  {
    method: 'post',
    path: '/auth/login',
    body: object({
      email: z.email().max(254),
      password: text.min(1).max(1024),
      guestSessionId: text.optional(),
    }),
    response: object({ user, redirectTo: z.literal('/') }),
  },
  { method: 'post', path: '/auth/logout', status: 204, body: empty.optional() },
  {
    method: 'get',
    path: '/auth/me',
    auth: true,
    response: object({ user, redirectTo: z.literal('/') }),
  },
  { method: 'get', path: '/me/preferences', auth: true, response: preferences },
  {
    method: 'put',
    path: '/me/preferences',
    auth: true,
    body: preferencesPatchSchema,
    response: preferences,
  },
  { method: 'get', path: '/me/saved', auth: true, response: object({ items: z.array(article) }) },
  {
    method: 'post',
    path: '/me/saved',
    auth: true,
    status: 201,
    body: object({ articleId: text.min(1).max(100) }),
  },
  { method: 'delete', path: '/me/saved/:articleId', auth: true, status: 204 },
  { method: 'get', path: '/me/alerts', auth: true, response: object({ alerts: z.array(alert) }) },
  {
    method: 'post',
    path: '/me/alerts',
    auth: true,
    status: 201,
    body: object({
      thresholdCentsKwhWithVat: number.min(-1000).max(1000),
      enabled: z.boolean().optional(),
    }),
    response: object({ alert }),
  },
  { method: 'delete', path: '/me/alerts/:id', auth: true, status: 204 },
  {
    method: 'get',
    path: '/me/notifications',
    auth: true,
    response: object({ notifications: z.array(notification), ...meta }),
  },
  {
    method: 'patch',
    path: '/me/notifications/:id',
    auth: true,
    body: object({ read: z.boolean() }),
    response: object({ notification }),
  },
  {
    method: 'post',
    path: '/me/push-subscriptions',
    auth: true,
    status: 201,
    body: object({ endpoint: z.url(), keys: object({ p256dh: text, auth: text }) }),
    response: object({ id: text }),
  },
  { method: 'delete', path: '/me/push-subscriptions/:id', auth: true, status: 204 },
  {
    method: 'get',
    path: '/me/portfolio',
    auth: true,
    response: object({
      holdings: z.array(valuedHolding),
      totalCostEur: number,
      totalValueEur: number,
      profitLossEur: number,
      profitLossPct: nullableNumber,
      partial: z.boolean(),
      ...meta,
    }),
  },
  {
    method: 'post',
    path: '/me/portfolio',
    auth: true,
    status: 201,
    body: holdingInput,
    response: object({ holding }),
  },
  {
    method: 'put',
    path: '/me/portfolio/:id',
    auth: true,
    body: holdingInput.partial(),
    response: object({ holding }),
  },
  { method: 'delete', path: '/me/portfolio/:id', auth: true, status: 204 },
  { method: 'get', path: '/me/stops', auth: true, response: object({ stops: z.array(stop) }) },
  {
    method: 'post',
    path: '/me/stops',
    auth: true,
    status: 201,
    body: object({ stopId: text.regex(/^\d{1,12}$/) }),
  },
  { method: 'delete', path: '/me/stops/:stopId', auth: true, status: 204 },
  {
    method: 'get',
    path: '/me/digest/today',
    auth: true,
    response: object({
      date,
      content: object({
        stories: z.array(story),
        weather: weather.nullable(),
        electricity: window.nullable(),
        portfolioChangeEur: nullableNumber,
        unavailable: z.array(text),
      }),
      createdAt: timestamp,
      ...meta,
    }),
  },
  {
    method: 'post',
    path: '/me/history',
    auth: true,
    status: 201,
    body: object({ articleId: text.min(1).max(100) }),
  },
  {
    method: 'get',
    path: '/me/history',
    auth: true,
    response: object({
      items: z.array(object({ article, openedAt: timestamp })),
      trackingEnabled: z.boolean(),
    }),
  },
  { method: 'delete', path: '/me/history', auth: true, status: 204 },
  {
    method: 'get',
    path: '/me/recommendations',
    auth: true,
    response: object({ items: z.array(article), ...meta }),
  },
  {
    method: 'get',
    path: '/admin/jobs',
    auth: true,
    admin: true,
    query: object({ limit: z.coerce.number().int().min(1).max(200).optional() }),
    response: object({
      jobs: z.array(
        object({
          id: text,
          name: text,
          startedAt: timestamp,
          finishedAt: timestamp.nullable(),
          status: z.enum(['running', 'success', 'failed']),
          trigger: z.enum(['manual', 'startup', 'cron', 'audit']),
          error: text.nullable(),
        }),
      ),
    }),
  },
];
const sceneResponse = (path: string) => {
  const schema = endpoints.find((e) => e.method === 'get' && e.path === path)?.response;
  if (!schema) throw new Error('Missing scene response schema: ' + path);
  return schema;
};
configureSceneSchemas({
  news: newsSceneDataSchema,
  weather: sceneResponse('/weather'),
  electricity: sceneResponse('/electricity'),
  markets: sceneResponse('/markets'),
  'world-event': eventSchema,
  baltic: object({
    grid: sceneResponse('/baltic/grid').nullable(),
    interconnectors: sceneResponse('/baltic/interconnectors').nullable(),
    incidents: sceneResponse('/baltic/incidents').nullable(),
  }),
  transport: object({
    stops: z.array(
      object({ id: text, name: text, departures: sceneResponse('/transport/departures') }),
    ),
  }),
  calendar: sceneResponse('/calendar/today'),
  digest: sceneResponse('/me/digest/today'),
  signals: object({
    centralBanks: sceneResponse('/signals/central-banks').nullable(),
    commodities: sceneResponse('/signals/commodities').nullable(),
    macro: sceneResponse('/signals/macro').nullable(),
  }),
});
const matcher = (path: string) => new RegExp('^' + path.replace(/:[A-Za-z]+/g, '[^/]+') + '/?$');
const routes = endpoints.map((endpoint) => ({ ...endpoint, matcher: matcher(endpoint.path) }));
export const contractMiddleware: RequestHandler = (req, res, next) => {
  const endpoint = routes.find(
    (item) => item.method === req.method.toLowerCase() && item.matcher.test(req.path),
  );
  if (!endpoint) {
    next();
    return;
  }
  (endpoint.query ?? empty).parse(req.query);
  if (endpoint.body) endpoint.body.parse(req.body);
  const json = res.json.bind(res);
  res.json = (body: unknown) => {
    if (res.statusCode < 400 && endpoint.response) {
      const parsed = endpoint.response.safeParse(body);
      if (!parsed.success) {
        logger.error(
          { path: req.path, issues: parsed.error.issues },
          'Response contract violation',
        );
        throw new AppError(500, 'RESPONSE_SCHEMA_ERROR', 'Unexpected response from the server.');
      }
      return json(parsed.data);
    }
    return json(body);
  };
  next();
};
const jsonSchema = (schema: z.ZodType) => z.toJSONSchema(schema, { target: 'draft-2020-12' });
export function openApiDocument() {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const endpoint of endpoints) {
    const path = '/api/v1' + endpoint.path.replace(/:([A-Za-z]+)/g, '{$1}'),
      parameters: Record<string, unknown>[] = [];
    for (const match of endpoint.path.matchAll(/:([A-Za-z]+)/g))
      parameters.push({ name: match[1], in: 'path', required: true, schema: { type: 'string' } });
    if (endpoint.query) {
      const schema = jsonSchema(endpoint.query);
      for (const [name, value] of Object.entries(schema.properties ?? {}))
        parameters.push({
          name,
          in: 'query',
          required: (schema.required ?? []).includes(name),
          schema: value,
        });
    }
    paths[path] ??= {};
    paths[path]![endpoint.method] = {
      summary: `${endpoint.method.toUpperCase()} ${endpoint.path}`,
      tags: [endpoint.path.split('/')[1]],
      parameters,
      ...(endpoint.auth
        ? { security: [{ cookieSession: [] }] }
        : endpoint.path.startsWith('/devices/') && endpoint.path !== '/devices/register'
          ? {
              security: [
                { deviceToken: [] },
                ...(endpoint.path.endsWith('/display-settings') ? [{ cookieSession: [] }] : []),
              ],
            }
          : {}),
      ...(endpoint.body
        ? {
            requestBody: {
              required: !endpoint.body.isOptional(),
              content: { 'application/json': { schema: jsonSchema(endpoint.body) } },
            },
          }
        : {}),
      responses: {
        [endpoint.status ?? 200]: {
          description: 'Success',
          ...(endpoint.response
            ? { content: { 'application/json': { schema: jsonSchema(endpoint.response) } } }
            : {}),
        },
        '400': { description: 'Validation error' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Rate limited' },
        '503': { description: 'Upstream unavailable' },
      },
    };
    if (endpoint.stream) {
      const streamOperation = paths[path]![endpoint.method] as {
        responses: Record<string, unknown>;
      };
      streamOperation.responses['200'] = {
        description: 'Server-Sent Events with durable Last-Event-ID replay; heartbeat every 25s',
        content: { 'text/event-stream': { schema: { type: 'string' } } },
      };
    }
    const operation = paths[path]![endpoint.method] as {
      description?: string;
      responses: Record<string, unknown>;
    };
    if (endpoint.admin) operation.description = 'Requires an administrator session.';
    if (endpoint.path === '/media/:key.webp')
      operation.responses['200'] = {
        description: 'Resized publisher image',
        content: { 'image/webp': { schema: { type: 'string', format: 'binary' } } },
      };
    if (endpoint.path === '/s/:code')
      operation.responses['302'] = {
        description: 'Redirect to the original article',
        headers: {
          Location: {
            description: 'Original publisher URL',
            schema: { type: 'string', format: 'uri' },
          },
        },
      };
    for (const [status, description] of Object.entries({
      '400': 'Validation error',
      '401': 'Authentication required',
      '403': 'Forbidden',
      '404': 'Not found',
      '409': 'Conflict',
      '413': 'Request body too large',
      '429': 'Rate limited',
      '500': 'Internal error',
      '503': 'Upstream unavailable',
    }))
      operation.responses[status] = {
        description,
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      };
    if (endpoint.path === '/me/history' && endpoint.method === 'post')
      operation.responses['204'] = { description: 'Tracking disabled; nothing recorded' };
  }
  const healthContent = { 'application/json': { schema: jsonSchema(healthSchema) } };
  paths['/health'] = {
    get: {
      summary: 'Database, upstream and job health',
      responses: {
        '200': {
          description: 'Database reachable; upstream status may be degraded',
          content: healthContent,
        },
        '503': { description: 'Database unavailable', content: healthContent },
      },
    },
  };
  return {
    openapi: '3.1.0',
    info: { title: 'Hommik API', version: '7.0.0' },
    servers: [{ url: '/' }],
    components: {
      schemas: { Error: jsonSchema(errorResponseSchema) },
      securitySchemes: {
        cookieSession: { type: 'apiKey', in: 'cookie', name: 'hommik_session' },
        deviceToken: { type: 'http', scheme: 'bearer', bearerFormat: 'Hommik device token' },
      },
    },
    paths,
  };
}
