import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import { writeFile, mkdir } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { endpoints, errorResponseSchema, healthSchema } from '../src/api/schemas.js';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { checkPriceAlerts } from '../src/services/electricity-tools.js';
import { z } from 'zod';
import { streamSchemas } from '../src/api/v3-schemas.js';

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
};
const argument = (key: string, fallback: string) =>
  process.argv.find((value) => value.startsWith(`--${key}=`))?.slice(key.length + 3) ?? fallback;
const base = argument('base', 'http://localhost:3001').replace(/\/$/, '');
const label = argument('label', 'after');
if (!/^[a-z0-9-]+$/.test(label)) throw new Error('Invalid report label');
const cookies = new Map<string, string>(),
  ownedUsers: string[] = [],
  ids: Record<string, string> = {},
  rows: Row[] = [];
let articleId = 'missing',
  city: unknown,
  registered = false;
const password = randomBytes(24).toString('hex'),
  email = `audit-${randomBytes(8).toString('hex')}@hommik.invalid`;
function inspect(body: unknown) {
  const arrays: unknown[][] = [],
    times: string[] = [];
  let stale: boolean | null = null;
  function visit(value: unknown, key = '', depth = 0) {
    if (depth > 8) return;
    if (Array.isArray(value)) {
      if (
        depth === 1 &&
        [
          'items',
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
        ].includes(key)
      )
        arrays.push(value);
      for (const row of value) visit(row, key, depth + 1);
      return;
    }
    if (value && typeof value === 'object') {
      for (const [name, item] of Object.entries(value)) {
        if (name === 'stale' && typeof item === 'boolean') stale = stale === true || item;
        if (
          [
            'publishedAt',
            'time',
            'date',
            'createdAt',
            'openedAt',
            'from',
            'startedAt',
            'newestArticleAt',
          ].includes(name) &&
          typeof item === 'string' &&
          /^\d{4}-/.test(item) &&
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
) {
  const started = performance.now();
  let status = 0,
    payload: unknown = null,
    valid = false,
    error = '';
  try {
    const response = await fetch(base + path, {
      method,
      redirect: 'follow',
      signal: AbortSignal.timeout(120000),
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(cookies.size
          ? { Cookie: [...cookies].map(([key, value]) => `${key}=${value}`).join('; ') }
          : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    status = response.status;
    for (const cookie of response.headers.getSetCookie()) {
      const first = cookie.split(';')[0]!,
        index = first.indexOf('=');
      cookies.set(first.slice(0, index), first.slice(index + 1));
    }
    const content = await response.text();
    payload =
      content && response.headers.get('content-type')?.includes('json')
        ? (JSON.parse(content) as unknown)
        : content || null;
    valid =
      status === 204 || (status === 201 && payload === null)
        ? !schema
        : schema
          ? schema.safeParse(payload).success
          : status >= 400
            ? errorResponseSchema.safeParse(payload).success
            : typeof payload === 'string' && payload.includes('swagger');
  } catch (caught) {
    error = caught instanceof Error ? caught.message : 'Request failed';
  }
  const details = inspect(payload);
  rows.push({
    endpoint: `${method} ${path}`,
    status,
    ...details,
    milliseconds: Math.round(performance.now() - started),
    shape: valid,
    pass: status === expected && valid,
    note: note || error,
  });
  return payload;
}
const record = (value: unknown) => z.record(z.string(), z.unknown()).parse(value);
const responseFor = (method: string, path: string) =>
  endpoints.find((item) => item.method === method.toLowerCase() && item.path === path)?.response;
async function auditStream(cursor?: string) {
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
      headers: cursor ? { 'Last-Event-ID': cursor } : {},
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
            .enum(['event.breaking', 'event.updated', 'price.tick', 'electricity.published'])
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
  return id;
}
try {
  if (config.MOCK_MODE || (await db.apiCache.findUnique({ where: { key: 'system:fixtures' } })))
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
      'Real server; provenance checked in local database',
    ),
  );
  if (health.mode !== 'real') throw new Error('Audit refuses a mock server.');
  const dashboard = record(
    await call('GET', '/api/v1/dashboard', undefined, 200, responseFor('get', '/dashboard')),
  );
  city = dashboard.city;
  for (const path of [
    '/news/sources',
    '/cities',
    '/news?limit=20',
    '/news?sort=latest&limit=20',
    '/weather?city=tallinn',
    '/electricity?day=today',
    '/electricity?day=tomorrow',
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
    await db.user.update({ where: { id: parsedUser.data.user.id }, data: { role: 'admin' } });
  }
  await call(
    'POST',
    '/api/v1/auth/login',
    { email, password },
    200,
    responseFor('post', '/auth/login'),
  );
  await call('GET', '/api/v1/auth/me', undefined, 200, responseFor('get', '/auth/me'));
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
  await call(
    'POST',
    '/api/v1/me/push-subscriptions',
    {
      endpoint: 'https://fcm.googleapis.com/fcm/send/audit-disabled',
      keys: { p256dh: 'a'.repeat(87), auth: 'b'.repeat(22) },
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
  if (endpoints.some((item) => item.path === '/admin/feeds'))
    await call('GET', '/api/v1/admin/feeds', undefined, 200, responseFor('get', '/admin/feeds'));
  await call('POST', '/api/v1/auth/logout', undefined, 204);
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
  const located = z
    .object({ events: z.array(z.object({ id: z.string() })) })
    .parse(eventResult).events;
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
    ['/markets/compare?symbols=AAPL,MSFT&range=1M', '/markets/compare'],
    ['/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02', '/markets/whatif'],
  ])
    await call('GET', '/api/v1' + path, undefined, 200, responseFor('get', contract!));
  const resume = await auditStream();
  await auditStream(resume ?? '0');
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
} finally {
  if (ownedUsers.length) {
    await db.newsRanking.deleteMany({ where: { userId: { in: ownedUsers } } });
    await db.user.deleteMany({ where: { id: { in: ownedUsers } } });
  }
  await mkdir('verification', { recursive: true });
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
    mode: 'real',
    contractOperations: endpoints.length + 3,
    rows,
    passed: rows.filter((row) => row.pass).length,
    failed: rows.filter((row) => !row.pass).length,
  };
  await writeFile(`verification/audit-${label}.json`, JSON.stringify(summary, null, 2) + '\n');
  await writeFile(
    `verification/audit-${label}.md`,
    `# Real backend endpoint audit (${label})\n\n${table}\n\nPassed ${summary.passed}/${rows.length}. Disabled outbound push and absent notification checks are explicitly labeled expected errors.\n`,
  );
  console.log(table);
  console.log(`Passed ${summary.passed}/${rows.length}`);
  await db.$disconnect();
  if (summary.failed) process.exitCode = 1;
}
