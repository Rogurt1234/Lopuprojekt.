import 'dotenv/config';
import { randomBytes, createECDH } from 'node:crypto';
import { writeFile, mkdir } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import {
  endpoints,
  errorResponseSchema,
  healthSchema,
  openApiDocument,
} from '../src/api/schemas.js';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { checkPriceAlerts } from '../src/services/electricity-tools.js';
import { z } from 'zod';
import { streamSchemas } from '../src/api/v3-schemas.js';
import { evaluateAlertRules } from '../src/services/alert-rules.js';
import { auditFinalisation } from './audit-finalisation.js';
import { retiredOperations } from '../src/api/retired-operations.js';
import { auditV7 } from './audit-v7.js';
import { auditHome } from './audit-v8-home.js';
import { auditHouseholds } from './audit-v8-household.js';
import { auditForecast } from './audit-v9.js';
import { auditAdmin } from './audit-admin.js';
import { setTimeout as delay } from 'node:timers/promises';
import { auditJsonShape } from './lib/audit-response.js';
import { serverErrorCodeSchema } from '../src/api/conventions/error-catalog.js';
import { localDate } from '../src/lib/time.js';
import {
  auditDevelopmentOptions,
  auditScenarioExpectation,
  auditScenarioSchema,
} from './lib/audit-development.js';
import { developmentPolicyForPath, developmentPolicy } from '../src/api/development-policy.js';
import { CANONICAL_JSON, supportsCanonical } from '../src/api/conventions/representation.js';
import { auditScenarioStream } from './lib/audit-scenario-stream.js';

type Row = {
  endpoint: string;
  status: number;
  count: number | null;
  newest: string | null;
  stale: boolean | null;
  milliseconds: number;
  shape: boolean;
  pass: boolean;
  note: string;
  scenario?: string;
  representation?: 'native' | 'canonical';
  controlled?: boolean;
};
const argument = (key: string, fallback: string) =>
  process.argv.find((value) => value.startsWith(`--${key}=`))?.slice(key.length + 3) ?? fallback;
const base = argument('base', 'http://localhost:3001').replace(/\/$/, '');
const label = argument('label', 'after');
const { mode, scenario } = auditDevelopmentOptions(process.argv.slice(2), process.env);
if (!/^[a-z0-9-]+$/.test(label)) throw new Error('Invalid report label');
const cookies = new Map<string, string>(),
  ownedUsers: string[] = [],
  ids: Record<string, string> = {},
  rows: Row[] = [];
const scenarioOperations = () =>
  [
    ...new Set(
      rows
        .filter((row) => row.controlled && row.pass)
        .flatMap((row) => {
          const [method, path] = row.endpoint.split(' ');
          const policy = developmentPolicyForPath(method!, path!.split('?')[0]!);
          return policy ? [policy.operation] : [];
        }),
    ),
  ].sort();
let auditComplete = false;
let articleId = 'missing',
  city: unknown,
  registered = false;
let lastWriteAt = 0;
const password = randomBytes(24).toString('hex'),
  email = `audit-${randomBytes(8).toString('hex')}@hommik.invalid`;
function inspect(body: unknown, canonical = false): Pick<Row, 'count' | 'newest' | 'stale'> {
  const arrays: unknown[][] = [],
    times: string[] = [];
  let stale: boolean | null = null;
  function visit(value: unknown, key = '', depth = 0) {
    if (depth > 8) return;
    if (['query', 'coverage', 'data'].includes(key)) return;
    if (Array.isArray(value)) {
      if (
        (depth === 1 || (canonical && depth === 2 && key === 'items')) &&
        [
          'items',
          'evaluations',
          'models',
          'outlets',
          'sentences',
          'mappings',
          'examples',
          'days',
          'subscriptions',
          'experiments',
          'assignments',
          'releases',
          'quotes',
          'instruments',
          'prices',
          'stories',
          'holdings',
          'rates',
          'history',
          'feeds',
          'jobs',
          'notifications',
          'stops',
          'departures',
          'filters',
          'appliances',
          'cities',
          'sources',
          'topics',
          'hourly',
          'alerts',
          'names',
          'events',
          'steps',
          'candles',
          'sectors',
          'series',
          'gainers',
          'layers',
          'features',
          'interconnectors',
          'incidents',
          'byType',
          'banks',
          'markets',
          'indicators',
          'rules',
          'buckets',
          'scenes',
          'devices',
          'users',
          'requests',
          'broadcasts',
          'flags',
          'consents',
          'records',
          'keys',
          'presets',
          'chokepoints',
          'components',
          'networks',
          'operators',
          'releases',
          'actions',
          'connections',
          'households',
          'carriers',
          'invites',
        ].includes(key)
      )
        arrays.push(value);
      for (const row of value) visit(row, key, depth + 1);
      return;
    }
    if (value && typeof value === 'object') {
      if (key === 'messages') arrays.push(Object.values(value));
      if (key === 'results' && 'items' in value && Array.isArray(value.items))
        arrays.push(value.items);
      for (const [name, item] of Object.entries(value)) {
        if (name === 'stale' && typeof item === 'boolean') stale = stale === true || item;
        if (
          [
            'publishedAt',
            'time',
            'date',
            'createdAt',
            'occurredAt',
            'openedAt',
            'startedAt',
            'newestArticleAt',
            'latestItemAt',
            'observedAt',
            'lastSeenAt',
          ].includes(name) &&
          typeof item === 'string' &&
          /^\d{4}-/.test(item) &&
          Number.isFinite(Date.parse(item))
        )
          times.push(item);
        if (
          name === 'from' &&
          depth >= 2 &&
          typeof item === 'string' &&
          Number.isFinite(Date.parse(item))
        )
          times.push(item);
        visit(item, name, depth + 1);
      }
    }
  }
  visit(body);
  return {
    count: arrays[0]?.length ?? null,
    newest: times.sort((a, b) => Date.parse(b) - Date.parse(a))[0] ?? null,
    stale,
  };
}
async function call(
  method: string,
  path: string,
  body?: unknown,
  expected = 200,
  schema?: z.ZodType,
  note = '',
  extraHeaders: Record<string, string> = {},
  controlled: 'native' | 'canonical' | null = null,
) {
  const policy = developmentPolicyForPath(method, path.split('?')[0]!);
  const endpoint = endpoints.find(
    (row) => developmentPolicy(row.method, row.path)?.operation === policy?.operation,
  );
  schema ??= endpoint?.response;
  const scenarioCompanions = Boolean(
    method === 'GET' && endpoint?.response && !endpoint.binary && !endpoint.stream,
  );
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    await delay(Math.max(0, 600 - (Date.now() - lastWriteAt)));
    lastWriteAt = Date.now();
  }
  const started = performance.now();
  let status = 0,
    payload: unknown = null,
    valid = false,
    error = '';
  try {
    const response = await fetch(base + path, {
      method,
      redirect: expected === 302 ? 'manual' : 'follow',
      signal: AbortSignal.timeout(120000),
      headers: {
        Origin: new URL(config.PUBLIC_APP_URL).origin,
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(cookies.size
          ? { Cookie: [...cookies].map(([key, value]) => `${key}=${value}`).join('; ') }
          : {}),
        ...(scenario && !scenarioCompanions ? { 'X-Hommik-Scenario': scenario } : {}),
        ...extraHeaders,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    status = response.status;
    for (const cookie of response.headers.getSetCookie()) {
      const first = cookie.split(';')[0]!,
        index = first.indexOf('=');
      cookies.set(first.slice(0, index), first.slice(index + 1));
    }
    if (response.headers.get('content-type')?.includes('application/vnd.pmtiles')) {
      const bytes = Buffer.from(await response.arrayBuffer());
      valid = bytes.subarray(0, 7).toString() === 'PMTiles' && bytes[7] === 3;
      payload = null;
    } else if (
      response.headers.get('content-type')?.includes('application/vnd.mapbox-vector-tile')
    ) {
      const bytes = Buffer.from(await response.arrayBuffer());
      valid = bytes.length > 0 && bytes[0] === 26;
      payload = null;
    } else if (response.headers.get('content-type')?.includes('audio/wav')) {
      const { parseWav } = await import('../src/services/narration/wav.js');
      const bytes = Buffer.from(await response.arrayBuffer());
      parseWav(bytes);
      valid = true;
      payload = null;
    } else if (response.headers.get('content-type')?.includes('image/png')) {
      const bytes = Buffer.from(await response.arrayBuffer());
      valid = bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
      payload = null;
    } else if (response.headers.get('content-type')?.includes('image/avif')) {
      const bytes = Buffer.from(await response.arrayBuffer());
      valid =
        bytes.subarray(4, 8).toString() === 'ftyp' &&
        bytes.subarray(8, 32).toString().includes('avif');
      payload = null;
    } else if (response.headers.get('content-type')?.includes('image/webp')) {
      const bytes = Buffer.from(await response.arrayBuffer());
      valid =
        bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP';
      payload = null;
    } else {
      const content = await response.text();
      payload =
        content && response.headers.get('content-type')?.includes('json')
          ? (JSON.parse(content) as unknown)
          : content || null;
      if (status !== expected) {
        const body = errorResponseSchema.safeParse(payload);
        const code = body.success ? serverErrorCodeSchema.safeParse(body.data.error.code) : null;
        if (code?.success) error = 'Unexpected server error: ' + code.data + '.';
      }
      valid =
        status === 302
          ? Boolean(
              response.headers.get('location') &&
                /^https?:/.test(response.headers.get('location')!),
            )
          : status >= 400 || schema || status === 204 || (status === 201 && payload === null)
            ? auditJsonShape(status, payload, schema)
            : typeof payload === 'string' &&
              (path === '/metrics'
                ? payload.includes('# TYPE hommik_sse_clients gauge')
                : payload.includes('swagger'));
      if (controlled && schema) valid = schema.safeParse(payload).success;
    }
  } catch (caught) {
    error = caught instanceof Error ? caught.message : 'Request failed';
  }
  const resource =
    controlled === 'canonical'
      ? z
          .object({ data: z.unknown(), stale: z.boolean(), updatedAt: z.string() })
          .safeParse(payload)
      : null;
  const details = inspect(
    resource?.success ? resource.data.data : payload,
    controlled === 'canonical',
  );
  if (resource?.success) {
    details.stale = resource.data.stale;
    details.newest ??= resource.data.updatedAt;
  }
  const milliseconds = Math.round(performance.now() - started),
    slowPreview =
      !controlled && path.split('?')[0] === '/api/v1/onboarding/preview' && milliseconds >= 300;
  const slowStateFailed =
    (controlled || !scenarioCompanions) &&
    scenario === 'slow' &&
    policy?.scenarios.includes(scenario) &&
    milliseconds < 2950;
  rows.push({
    endpoint: `${method} ${path}`.replace(
      /([?&](?:token|code|secret|key|state|signature|sig)=)[^&\s]*/gi,
      '$1[redacted]',
    ),
    status,
    ...details,
    milliseconds,
    shape: valid,
    pass: status === expected && valid && !slowPreview && !slowStateFailed,
    ...(scenario
      ? {
          scenario,
          representation: controlled ?? ('native' as const),
          controlled: Boolean(controlled || !scenarioCompanions),
        }
      : {}),
    note: [
      note,
      error,
      ...(slowPreview ? ['Preview exceeds the 300 ms limit.'] : []),
      ...(slowStateFailed ? ['Scenario delay was shorter than three seconds.'] : []),
    ]
      .filter(Boolean)
      .join(' '),
  });
  if (mode === 'mock' && rows.length % 20 === 0)
    console.log(
      JSON.stringify({ completed: rows.length, endpoint: rows.at(-1)!.endpoint, status }),
    );
  if (scenario && !controlled && method === 'GET') {
    if (endpoint && scenarioCompanions) {
      const expectedState =
        status === expected ? auditScenarioExpectation(endpoint, scenario, expected) : expected;
      for (const representation of [
        'native',
        ...(supportsCanonical(endpoint) ? (['canonical'] as const) : []),
      ] as const)
        await call(
          method,
          path,
          undefined,
          expectedState,
          auditScenarioSchema(
            endpoint,
            scenario,
            representation === 'canonical',
            expectedState,
            status,
          ),
          `Selected ${scenario} state; ${representation} response.`,
          {
            ...extraHeaders,
            'X-Hommik-Scenario': scenario,
            Accept: representation === 'canonical' ? CANONICAL_JSON : 'application/json',
          },
          representation,
        );
    }
  }
  return payload;
}
const record = (value: unknown) => z.record(z.string(), z.unknown()).parse(value);
const responseFor = (method: string, path: string) =>
  endpoints.find((item) => item.method === method.toLowerCase() && item.path === path)?.response;
async function auditStream(cursor?: string, authenticated = true) {
  const path = '/api/v1/stream?symbols=AAPL,MSFT' + (cursor === undefined ? '&lastEventId=0' : ''),
    started = performance.now(),
    controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 10000);
  let status = 0,
    shape = false,
    id: string | undefined,
    newest: string | null = null,
    note = '';
  try {
    const response = await fetch(base + path, {
      headers: {
        ...(cursor ? { 'Last-Event-ID': cursor } : {}),
        ...(authenticated
          ? { Cookie: [...cookies].map(([key, value]) => `${key}=${value}`).join('; ') }
          : {}),
      },
      signal: controller.signal,
    });
    status = response.status;
    if (status !== 200 || !response.headers.get('content-type')?.includes('text/event-stream'))
      throw new Error('Expected SSE response');
    const reader = response.body!.getReader();
    let buffer = '';
    while (!id) {
      const chunk = await reader.read();
      if (chunk.done) throw new Error('SSE ended without a replay frame');
      buffer += new TextDecoder().decode(chunk.value);
      const frames = buffer.split('\n\n');
      buffer = frames.pop()!;
      for (const frame of frames) {
        const type = /^event: (.+)$/m.exec(frame)?.[1],
          frameId = /^id: (\d+)$/m.exec(frame)?.[1],
          data = /^data: (.+)$/m.exec(frame)?.[1];
        if (!type || !frameId || !data) continue;
        const key = z
            .enum([
              'event.breaking',
              'event.updated',
              'price.tick',
              'electricity.published',
              'electricity.forecast.updated',
              'alert.triggered',
            ])
            .parse(type),
          payload = streamSchemas[key].parse(JSON.parse(data) as unknown);
        if (cursor && Number(frameId) <= Number(cursor)) throw new Error('Duplicate replay frame');
        shape = true;
        id = frameId;
        newest = 'time' in payload ? payload.time : payload.updatedAt;
        break;
      }
    }
    await reader.cancel();
    note = cursor
      ? `Replay strictly after Last-Event-ID ${cursor}`
      : 'Durable replay; validated typed SSE frame';
  } catch (error) {
    note = error instanceof Error ? error.message : 'SSE verification failed';
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
  rows.push({
    endpoint: `GET ${path}`,
    status,
    count: id ? 1 : 0,
    newest,
    stale: false,
    milliseconds: Math.round(performance.now() - started),
    shape,
    pass: status === 200 && shape,
    note,
  });
  if (scenario)
    rows.push(
      await auditScenarioStream(
        base,
        scenario,
        authenticated
          ? [...cookies].map(([key, value]) => `${key}=${value}`).join('; ')
          : undefined,
      ),
    );
  return id;
}
try {
  if (
    mode === 'real' &&
    (config.MOCK_MODE || (await db.apiCache.findUnique({ where: { key: 'system:fixtures' } })))
  )
    throw new Error('Audit refuses a fixture-backed database. Use the real server/environment.');
  if (config.VAPID_PRIVATE_KEY || config.SMTP_HOST)
    throw new Error(
      'Audit requires outbound push/email disabled so its account checks cannot send messages.',
    );
  const health = record(
    await call(
      'GET',
      '/health',
      undefined,
      200,
      healthSchema,
      mode === 'real'
        ? 'Real server; provenance checked in local database'
        : 'Explicit isolated mock contract audit.',
    ),
  );
  if (health.mode !== mode) throw new Error('Audit/server mode mismatch.');
  await call('GET', '/api/v1/health', undefined, 200, healthSchema);
  await call(
    'GET',
    '/health/ready',
    undefined,
    200,
    z.object({ status: z.literal('ready') }).strict(),
  );
  const register = await call(
    'POST',
    '/api/v1/auth/register',
    { email, password, displayName: 'Backend audit' },
    201,
    responseFor('post', '/auth/register'),
  );
  const parsedUser = z.object({ user: z.object({ id: z.string() }) }).safeParse(register);
  if (parsedUser.success) {
    ownedUsers.push(parsedUser.data.user.id);
    registered = true;
    await db.user.update({
      where: { id: parsedUser.data.user.id },
      data: { role: 'admin', emailVerified: true },
    });
  }
  await call(
    'POST',
    '/api/v1/auth/login',
    { email, password },
    200,
    responseFor('post', '/auth/login'),
  );
  const dashboard = record(
    await call('GET', '/api/v1/dashboard', undefined, 200, responseFor('get', '/dashboard')),
  );
  for (const path of ['/map/basemap', '/map/style.json'])
    await call('GET', '/api/v1' + path, undefined, 200, responseFor('get', path));
  await call('GET', '/api/v1/map/world.pmtiles', undefined, 200);
  await call('GET', '/api/v1/map/tiles/0/0/0.mvt', undefined, 200);
  city = dashboard.city;
  for (const now of mode === 'real' ? ['2000-12-24T07:30:00+02:00', 'invalid'] : [])
    await call(
      'GET',
      '/api/v1/nameday',
      undefined,
      200,
      responseFor('get', '/nameday')!.and(z.object({ date: z.literal(localDate()) })),
      `Real mode must ignore the ${now === 'invalid' ? 'invalid' : 'valid'} development clock.`,
      { 'X-Hommik-Now': now },
    );
  await call(
    'GET',
    '/api/v1/demo/catalog',
    undefined,
    404,
    undefined,
    'The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs.',
  );
  for (const scenario of mode === 'real' ? ['empty', 'error-upstream', 'invalid'] : [])
    await call(
      'GET',
      '/api/v1/cities',
      undefined,
      200,
      responseFor('get', '/cities')!.and(z.object({ cities: z.array(z.unknown()).min(1) })),
      `Real mode must ignore development scenario ${scenario}.`,
      { 'X-Hommik-Scenario': scenario },
    );
  if (mode === 'mock' && config.DEMO_MODE) {
    await call(
      'POST',
      '/api/v1/auth/login',
      { email: 'mari@hommik.example', password: 'Hommik-demo-2026!' },
      200,
      responseFor('post', '/auth/login'),
    );
    await call('GET', '/api/v1/demo/catalog', undefined, 200, responseFor('get', '/demo/catalog'));
    await call('POST', '/api/v1/auth/logout', undefined, 204);
    await call(
      'POST',
      '/api/v1/auth/login',
      { email, password },
      200,
      responseFor('post', '/auth/login'),
    );
  }
  for (const path of [
    '/capabilities?pageSize=200',
    '/settings/schema',
    '/screen?layout=desktop',
    '/screen?layout=portrait',
    '/screen?layout=landscape',
    '/screen?layout=mobile',
    '/i18n/et',
    '/news/sources',
    '/cities',
    '/catalog/i18n?language=en',
    '/news?limit=20',
    '/news?sort=latest&limit=20',
    '/weather?city=tallinn',
    '/electricity?day=today',
    '/electricity?day=tomorrow',
    '/electricity/now-summary',
    '/electricity/month',
    '/electricity/plan?hours=3&kwh=2&days=7',
    '/electricity/window?hours=3',
    '/markets?symbols=TAL1T,AAPL',
    '/markets/search?q=apple',
    '/markets/AAPL?range=1M',
    '/currency',
    '/nameday',
    '/news/stories',
    '/news/trending',
    '/search?q=Eesti',
    '/electricity/appliances',
    '/electricity/cost?kwh=2&durationMinutes=90',
    '/electricity/stats?period=week',
    '/currency/convert?from=EUR&to=USD&amount=100',
    '/currency/history?code=USD&days=30',
    '/weather/compare?cities=tallinn,tartu',
    '/transport/stops?q=Estonia',
    '/transport/departures?stopId=1627',
    '/transport/departures?stopIds=1627',
    '/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000',
    '/transport/vehicles',
    '/calendar/today',
    '/push/key',
  ]) {
    const route = path.split('?')[0]!,
      contractPath = route === '/markets/AAPL' ? '/markets/:symbol' : route;
    const result = await call(
      'GET',
      '/api/v1' + path,
      undefined,
      200,
      responseFor('get', contractPath),
    );
    if (route === '/news') {
      const parsed = z.object({ items: z.array(z.object({ id: z.string() })) }).safeParse(result);
      articleId = parsed.success ? (parsed.data.items[0]?.id ?? 'missing') : 'missing';
    }
  }
  for (const path of retiredOperations)
    await call('GET', '/api/v1' + path, undefined, 410, errorResponseSchema);
  const feeds = await db.transitFeed.findMany({
    where: config.MOCK_MODE ? {} : { origin: 'real' },
  });
  const line = await db.transitLine.findFirst({
    where: { generation: { in: feeds.map((row) => row.generation) } },
  });
  const lineId = config.MOCK_MODE ? 'tal:bus:18' : line?.id;
  await call(
    'GET',
    '/api/v1/transport/lines/' + encodeURIComponent(lineId ?? 'missing') + '/shape',
    undefined,
    lineId ? 200 : 404,
    lineId ? responseFor('get', '/transport/lines/:id/shape') : errorResponseSchema,
  );
  await call('GET', '/api/v1/auth/me', undefined, 200, responseFor('get', '/auth/me'));
  await call(
    'POST',
    '/api/v1/client-errors',
    { route: '/login?example=discarded', version: 'dev', kind: 'render', errorName: 'TypeError' },
    202,
    responseFor('post', '/client-errors'),
  );
  await call(
    'GET',
    '/api/v1/admin/client-errors',
    undefined,
    200,
    responseFor('get', '/admin/client-errors'),
  );
  await call(
    'GET',
    '/api/v1/me/activity?limit=20',
    undefined,
    200,
    responseFor('get', '/me/activity'),
  );
  await call(
    'GET',
    '/api/v1/me/preferences',
    undefined,
    200,
    responseFor('get', '/me/preferences'),
  );
  await call(
    'PUT',
    '/api/v1/me/preferences',
    { city, language: 'et', digestEmailEnabled: false },
    200,
    responseFor('put', '/me/preferences'),
  );
  await call('POST', '/api/v1/me/saved', { articleId }, 201);
  await call('GET', '/api/v1/me/saved', undefined, 200, responseFor('get', '/me/saved'));
  await call('DELETE', `/api/v1/me/saved/${articleId}`, undefined, 204);
  const alert = z
    .object({ alert: z.object({ id: z.string() }) })
    .safeParse(
      await call(
        'POST',
        '/api/v1/me/alerts',
        { thresholdCentsKwhWithVat: 1000 },
        201,
        responseFor('post', '/me/alerts'),
      ),
    );
  if (alert.success) ids.alert = alert.data.alert.id;
  await call('GET', '/api/v1/me/alerts', undefined, 200, responseFor('get', '/me/alerts'));
  if (registered) await checkPriceAlerts().catch(() => undefined);
  const inbox = z
    .object({ notifications: z.array(z.object({ id: z.string() })) })
    .safeParse(
      await call(
        'GET',
        '/api/v1/me/notifications',
        undefined,
        200,
        responseFor('get', '/me/notifications'),
      ),
    );
  ids.notification = inbox.success ? (inbox.data.notifications[0]?.id ?? 'missing') : 'missing';
  await call(
    'PATCH',
    `/api/v1/me/notifications/${ids.notification}`,
    { read: true },
    ids.notification === 'missing' ? 404 : 200,
    ids.notification === 'missing'
      ? errorResponseSchema
      : responseFor('patch', '/me/notifications/:id'),
    ids.notification === 'missing'
      ? 'Expected 404: no matching day-ahead notification available'
      : '',
  );
  await call('DELETE', `/api/v1/me/alerts/${ids.alert ?? 'missing'}`, undefined, 204);
  const auditPushCurve = createECDH('prime256v1');
  auditPushCurve.generateKeys();
  await call(
    'POST',
    '/api/v1/me/push-subscriptions',
    {
      endpoint: 'https://fcm.googleapis.com/fcm/send/audit-disabled',
      keys: {
        p256dh: auditPushCurve.getPublicKey().toString('base64url'),
        auth: randomBytes(16).toString('base64url'),
      },
    },
    503,
    errorResponseSchema,
    'Expected PUSH_DISABLED: outbound push is intentionally unconfigured',
  );
  await call('DELETE', '/api/v1/me/push-subscriptions/audit-none', undefined, 204);
  const holding = z
    .object({ holding: z.object({ id: z.string() }) })
    .safeParse(
      await call(
        'POST',
        '/api/v1/me/portfolio',
        { symbol: 'TAL1T', quantity: 1, buyPrice: 1, currency: 'EUR', boughtAt: '2026-11-27' },
        201,
        responseFor('post', '/me/portfolio'),
      ),
    );
  ids.holding = holding.success ? holding.data.holding.id : 'missing';
  await call('GET', '/api/v1/me/portfolio', undefined, 200, responseFor('get', '/me/portfolio'));
  await call(
    'PUT',
    `/api/v1/me/portfolio/${ids.holding}`,
    { quantity: 2 },
    200,
    responseFor('put', '/me/portfolio/:id'),
  );
  await call('DELETE', `/api/v1/me/portfolio/${ids.holding}`, undefined, 204);
  await call('POST', '/api/v1/me/stops', { stopId: '1627' }, 201);
  await call(
    'PUT',
    '/api/v1/me/stops/1627',
    { lineIds: [], directionIds: [] },
    200,
    responseFor('put', '/me/stops/:stopId'),
  );
  await call('GET', '/api/v1/me/stops', undefined, 200, responseFor('get', '/me/stops'));
  await call('DELETE', '/api/v1/me/stops/1627', undefined, 204);
  await call(
    'GET',
    '/api/v1/me/digest/today',
    undefined,
    200,
    responseFor('get', '/me/digest/today'),
  );
  await call('POST', '/api/v1/me/history', { articleId }, 201);
  await call('GET', '/api/v1/me/history', undefined, 200, responseFor('get', '/me/history'));
  await call(
    'GET',
    '/api/v1/me/recommendations',
    undefined,
    200,
    responseFor('get', '/me/recommendations'),
  );
  await call('DELETE', '/api/v1/me/history', undefined, 204);
  if (endpoints.some((item) => item.path === '/me/news-filters')) {
    const filter = z
      .object({ filter: z.object({ id: z.string() }) })
      .safeParse(
        await call(
          'POST',
          '/api/v1/me/news-filters',
          { kind: 'keyword', value: 'audit-only-keyword' },
          201,
          responseFor('post', '/me/news-filters'),
        ),
      );
    await call(
      'GET',
      '/api/v1/me/news-filters',
      undefined,
      200,
      responseFor('get', '/me/news-filters'),
    );
    await call(
      'DELETE',
      `/api/v1/me/news-filters/${filter.success ? filter.data.filter.id : 'missing'}`,
      undefined,
      204,
    );
  }
  await call('GET', '/api/v1/admin/jobs', undefined, 200, responseFor('get', '/admin/jobs'));
  await call('GET', '/api/v1/admin/status', undefined, 200, responseFor('get', '/admin/status'));
  await call(
    'GET',
    '/api/v1/admin/dead-letters',
    undefined,
    200,
    responseFor('get', '/admin/dead-letters'),
  );
  await call(
    'GET',
    '/live',
    undefined,
    200,
    z.object({ status: z.literal('ok'), uptimeSeconds: z.number() }).strict(),
  );
  await call('GET', '/ready', undefined, 200, z.object({ status: z.literal('ready') }).strict());
  await call('GET', '/metrics', undefined, 200);
  if (endpoints.some((item) => item.path === '/admin/feeds'))
    await call('GET', '/api/v1/admin/feeds', undefined, 200, responseFor('get', '/admin/feeds'));
  for (const [path, contract] of [
    ['/layers', '/layers'],
    ...[
      'earthquakes',
      'natural',
      'disasters',
      'wildfires',
      'news-events',
      'conflict',
      'weather-alerts',
      'ships',
      'cables',
      'energy',
    ].map((id) => [`/layers/${id}`, '/layers/:id']),
    ['/layers/flights?bbox=24,59,26,61', '/layers/:id'],
    ['/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01', '/layers/:id'],
    ['/baltic/interconnectors', '/baltic/interconnectors'],
    ['/baltic/grid', '/baltic/grid'],
    ['/baltic/incidents', '/baltic/incidents'],
    ['/baltic/ships', '/baltic/ships'],
    ['/countries/FI', '/countries/:iso2'],
    ['/countries/EE', '/countries/:iso2'],
    ['/countries/UA/timeline', '/countries/:iso2/timeline'],
    ['/signals/central-banks', '/signals/central-banks'],
    ['/transport/status', '/transport/status'],
    ['/transport/airport?direction=departures', '/transport/airport'],
    ['/transport/airport?direction=arrivals', '/transport/airport'],
    ['/weather/radar', '/weather/radar'],
    ['/weather/nowcast', '/weather/nowcast'],
    ['/weather/nature', '/weather/nature'],
    ['/calendar/holidays?language=en', '/calendar/holidays'],
    ['/signals/commodities', '/signals/commodities'],
    ['/signals/euribor', '/signals/euribor'],
    ['/markets/heatmap?index=sp500', '/markets/heatmap'],
    ['/markets/heatmap?index=eurostoxx50', '/markets/heatmap'],
    ['/markets/heatmap?index=omxt', '/markets/heatmap'],
    ['/signals/macro?region=ee', '/signals/macro'],
    ['/signals/macro?region=eu', '/signals/macro'],
    ['/timeline/summary?bucket=hour', '/timeline/summary'],
    ['/timeline/summary?bucket=day', '/timeline/summary'],
    ['/events?from=2026-11-29&to=2026-12-01', '/events'],
  ])
    await call('GET', '/api/v1' + path, undefined, 200, responseFor('get', contract!));
  const radarData = z
    .object({ frames: z.array(z.object({ tileUrl: z.string() })), reason: z.string().nullable() })
    .parse(
      await call(
        'GET',
        '/api/v1/weather/radar',
        undefined,
        200,
        responseFor('get', '/weather/radar'),
      ),
    );
  const tileUrl = radarData.frames[0]?.tileUrl
    .replace('{z}', '0')
    .replace('{x}', '0')
    .replace('{y}', '0');
  await call(
    'GET',
    tileUrl ?? '/api/v1/weather/radar/tiles/1/0/0/0.png',
    undefined,
    tileUrl ? 200 : radarData.reason === 'UPSTREAM_UNAVAILABLE' ? 503 : 404,
  );
  const newRule = z.object({ rule: z.object({ id: z.string() }) }).parse(
    await call(
      'POST',
      '/api/v1/me/alert-rules',
      {
        type: 'price',
        params: { kind: 'electricity', direction: 'below', threshold: 100000 },
      },
      201,
      responseFor('post', '/me/alert-rules'),
    ),
  ).rule.id;
  await call(
    'GET',
    '/api/v1/me/alert-rules',
    undefined,
    200,
    responseFor('get', '/me/alert-rules'),
  );
  await call(
    'PUT',
    '/api/v1/me/alert-rules',
    { id: newRule, minSeverity: 60 },
    200,
    responseFor('put', '/me/alert-rules'),
  );
  await call(
    'PUT',
    '/api/v1/me/alert-rules/' + newRule,
    { enabled: true },
    200,
    responseFor('put', '/me/alert-rules/:id'),
  );
  await evaluateAlertRules(ownedUsers[0]);
  const triggered = await db.notification.findFirstOrThrow({
    where: { userId: ownedUsers[0], ruleId: newRule },
    orderBy: { createdAt: 'desc' },
  });
  await call(
    'GET',
    '/api/v1/me/notifications',
    undefined,
    200,
    responseFor('get', '/me/notifications'),
  );
  await call(
    'POST',
    `/api/v1/me/notifications/${triggered.id}/read`,
    undefined,
    200,
    responseFor('post', '/me/notifications/:id/read'),
  );
  const privateFrame = await db.streamMessage.findFirstOrThrow({
    where: { recipientUserId: ownedUsers[0], type: 'alert.triggered' },
    orderBy: { id: 'desc' },
  });
  await auditStream(String(privateFrame.id - 1), true);
  await call('DELETE', '/api/v1/me/alert-rules', { id: newRule }, 204);
  const secondRule = z
    .object({ rule: z.object({ id: z.string() }) })
    .parse(
      await call(
        'POST',
        '/api/v1/me/alert-rules',
        { type: 'keyword', params: { keyword: 'audit-unused-keyword' } },
        201,
        responseFor('post', '/me/alert-rules'),
      ),
    ).rule.id;
  await call('DELETE', '/api/v1/me/alert-rules/' + secondRule, undefined, 204);
  await auditHome({ call, responseFor });
  await auditHouseholds({ call, responseFor, userId: ownedUsers[0]! });
  await auditForecast({ call, responseFor });
  await auditAdmin({ call, responseFor, userId: ownedUsers[0]! });
  await auditFinalisation({ call, responseFor });
  await call(
    'GET',
    '/api/openapi.json',
    undefined,
    200,
    z.object({ openapi: z.literal('3.1.0'), paths: z.record(z.string(), z.unknown()) }),
  );
  await call('GET', '/api/docs/', undefined, 200);
  const eventResult = await call(
    'GET',
    '/api/v1/events',
    undefined,
    200,
    responseFor('get', '/events'),
  );
  const parsedEvents = z
    .object({ events: z.array(z.object({ id: z.string() })) })
    .safeParse(eventResult);
  // The failed list row remains a failure; exercise later operations as well.
  const located = parsedEvents.success ? parsedEvents.data.events : [];
  for (const language of ['et', 'en'])
    await call(
      'GET',
      `/api/v1/events/${located[0]?.id ?? 'missing'}/briefing?language=${language}`,
      undefined,
      200,
      responseFor('get', '/events/:id/briefing'),
    );
  for (const range of ['1D', '5D', '1M', '6M', '1Y', '5Y'])
    await call(
      'GET',
      `/api/v1/markets/AAPL/candles?range=${range}`,
      undefined,
      200,
      responseFor('get', '/markets/:symbol/candles'),
    );
  for (const universe of ['baltic', 'us', 'eu'])
    await call(
      'GET',
      `/api/v1/markets/heatmap?universe=${universe}`,
      undefined,
      200,
      responseFor('get', '/markets/heatmap'),
    );
  for (const [path, contract] of [
    ['/markets/movers?universe=us', '/markets/movers'],
    ['/markets/AAPL/news', '/markets/:symbol/news'],
    ['/markets/AAPL/profile', '/markets/:symbol/profile'],
    ['/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02', '/markets/whatif'],
  ])
    await call('GET', '/api/v1' + path, undefined, 200, responseFor('get', contract!));
  const resume = await auditStream();
  await auditStream(resume ?? '0');
  // This includes password reset and account erasure, so run it after authenticated reads.
  await auditV7({ call, responseFor, userId: ownedUsers[0]!, email });
  await call('POST', '/api/v1/auth/logout', undefined, 204);
  const missing = endpoints.filter(
    (endpoint) =>
      !rows.some((row) => {
        const [method, path] = row.endpoint.split(' ');
        return (
          method === endpoint.method.toUpperCase() &&
          new RegExp('^/api/v1' + endpoint.path.replace(/:[^/]+/g, '[^/]+') + '$').test(
            path!.split('?')[0]!,
          )
        );
      }),
  );
  if (missing.length)
    throw new Error(
      `Audit omitted contract operations: ${missing.map((item) => item.method + ' ' + item.path).join(', ')}`,
    );
  if (scenario) {
    const covered = new Set(scenarioOperations());
    for (const [path, methods] of Object.entries(openApiDocument().paths))
      for (const method of Object.keys(methods).filter((value) =>
        ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'].includes(value),
      )) {
        const key = method.toUpperCase() + ' ' + path;
        if (!covered.has(key))
          rows.push({
            endpoint: 'COVERAGE ' + key,
            status: 0,
            count: null,
            newest: null,
            stale: null,
            milliseconds: 0,
            shape: false,
            pass: false,
            note: 'No passing actual HTTP probe carried the selected scenario for this operation.',
          });
      }
  }
  auditComplete = true;
} finally {
  const owned = await db.user.findMany({
    where: { OR: [{ id: { in: ownedUsers } }, { email }] },
    select: { id: true },
  });
  const ownedIds = owned.map((user) => user.id);
  if (ownedIds.length) {
    await db.newsRanking.deleteMany({ where: { userId: { in: ownedIds } } });
    await db.user.deleteMany({ where: { id: { in: ownedIds } } });
  }
  await mkdir('verification', { recursive: true });
  if (!auditComplete)
    rows.push({
      endpoint: 'AUDIT completion',
      status: 0,
      count: null,
      newest: null,
      stale: null,
      milliseconds: 0,
      shape: false,
      pass: false,
      note: 'Audit stopped before every contract operation was exercised.',
    });
  const table = [
    '| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |',
    '|---|---:|---:|---|---|---:|---|---|',
    ...rows.map(
      (row) =>
        `| ${row.endpoint} | ${row.status} | ${row.count ?? '—'} | ${row.newest ?? '—'} | ${row.stale ?? '—'} | ${row.milliseconds} | ${row.shape ? 'pass' : 'FAIL'} | ${row.pass ? 'pass' : 'FAIL'}${row.note ? ' · ' + row.note : ''} |`,
    ),
  ].join('\n');
  const summary = {
    date: new Date().toISOString(),
    base,
    mode,
    ...(scenario ? { scenario } : {}),
    ...(scenario ? { scenarioOperations: scenarioOperations() } : {}),
    complete: auditComplete,
    contractOperations: Object.values(openApiDocument().paths).reduce(
      (count, methods) =>
        count +
        Object.keys(methods).filter((method) =>
          ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'].includes(method),
        ).length,
      0,
    ),
    rows,
    passed: rows.filter((row) => row.pass).length,
    failed: rows.filter((row) => !row.pass).length,
  };
  await writeFile(`verification/audit-${label}.json`, JSON.stringify(summary, null, 2) + '\n');
  await writeFile(
    `verification/audit-${label}.md`,
    `# ${mode === 'real' ? 'Real' : 'Isolated mock'} backend endpoint audit (${label})\n\n${table}\n\nPassed ${summary.passed}/${rows.length}. Disabled outbound push and absent notification checks are explicitly labeled expected errors.\n`,
  );
  console.log(table);
  console.log(`Passed ${summary.passed}/${rows.length}`);
  await db.$disconnect();
  if (summary.failed) process.exitCode = 1;
}
