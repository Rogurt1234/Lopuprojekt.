import { randomBytes, randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'node:url';
import { rateLimit } from 'express-rate-limit';
import { db } from './db/client.js';
import cookieParser from 'cookie-parser';
import express, { type Request, type Response } from 'express';
import { DateTime } from 'luxon';
import { basemapRouter } from './routes/basemap.js';
import { holidaysForYear } from './services/calendar.js';
import { finalWindow, type FinalSlot } from './services/energy.js';
import { windowUnits } from './services/electricity-pricing.js';
import { endpoints, openApiDocument } from './api/schemas.js';
import { apiExamples, exampleKey } from './api/examples.js';
import { canonicalExamples } from './api/conventions/openapi.js';
import { CANONICAL_JSON, canonicalResponse, supportsCanonical, wantsCanonical } from './api/conventions/representation.js';
import { compileEndpointMatcher } from './api/endpoint-matcher.js';
import { publicDataPath } from './api/access-policy.js';
import snapshot from './mocks/data/presentation.json' with { type: 'json' };
import { presentationAccount, presentationDisplayId } from './mocks/presentation-identity.js';

const hosted = process.env.HOMMIK_PUBLIC_PRESENTATION === 'true';
if (hosted !== (process.env.NODE_ENV === 'production')) throw new Error('Public presentation needs the explicit hosted launcher.');
if (hosted && new URL(process.env.DATABASE_URL!).pathname !== '/hommik_presentation') throw new Error('Use a dedicated presentation database.');

const webPort = Number(process.env.HOMMIK_WEB_PORT ?? 5173);
const apiPort = Number(hosted ? process.env.PORT ?? 10000 : process.env.HOMMIK_DEMO_API_PORT ?? 3102);
const site = hosted ? new URL(process.env.PUBLIC_APP_URL!).origin : 'http://localhost:' + webPort;
if (hosted && !site.startsWith('https://')) throw new Error('HTTPS is required for public presentation.');
const remoteCode = 'demo-wall-remote';
const ttl = 30 * 60_000;
const timezone = 'Europe/Tallinn';
const stored = hosted ? await db.apiCache.findUniqueOrThrow({ where: { key: 'school:presentation' } }) : null;
if (stored && stored.origin !== 'fixture') throw new Error('Unexpected public fixture origin.');
const dataset = stored ? stored.payload as typeof snapshot : snapshot;
const source = dataset.responses as Record<string, unknown>;
const findEndpoint = compileEndpointMatcher(endpoints);
const demoUser = {
  id: 'mari-presentation',
  email: presentationAccount.email,
  displayName: presentationAccount.displayName,
  emailVerified: true,
  onboardingStatus: 'completed',
  onboardingCompletedAt: dataset.capturedAt,
  onboardingSkippedAt: null,
};
type DemoUser = Omit<typeof demoUser, 'onboardingCompletedAt'> & { onboardingCompletedAt: string };
const hostedUser = hosted ? await db.user.findUniqueOrThrow({ where: { email: demoUser.email } }) : null;
const accounts = new Map([
  [demoUser.email, { user: demoUser, passwordHash: hostedUser?.passwordHash ?? bcrypt.hashSync(presentationAccount.password, 10) }],
]);
const sessions = new Map<string, { user: DemoUser; expires: number }>();
const remotes = new Map<string, number>();
const drafts = new Map<string, { token: string; revision: number; steps: Record<string, unknown> }>();
const remoteExample = apiExamples.responses['GET /remote/:deviceId'] as Record<string, unknown>;
let remoteProfile = structuredClone(remoteExample.profile) as Record<string, unknown>;
let previousRemote: Record<string, unknown> | null = null;
const feedStreams = new Set<Response>();
const streamId = () => String(Date.now()).slice(-10);
const clock = () => DateTime.now().setZone(timezone);
const today = () => clock().toISODate();

function fail(res: Response, status: number, code: string, message: string) {
  return res.status(status).json({ error: { code, message } });
}

function setCookie(res: Response, name: string, value: string) {
  res.cookie(name, value, { httpOnly: true, sameSite: 'lax', secure: hosted, path: '/', maxAge: ttl });
}

function liveDates(value: unknown, offset = clock().startOf('day').toMillis() -
    DateTime.fromISO(dataset.capturedAt).setZone(timezone).startOf('day').toMillis()): unknown {
  if (typeof value === 'string') {
    if (/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(value))
      return new Date(Date.parse(value) + offset).toISOString();
    if (/^\d{4}-\d\d-\d\d$/.test(value))
      return DateTime.fromISO(value, { zone: timezone }).plus({ milliseconds: offset }).toISODate();
    return value;
  }
  if (Array.isArray(value)) return value.map(item => liveDates(item, offset));
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, liveDates(item, offset)]));
  return value;
}

function overlay(base: Record<string, unknown>, patch: Record<string, unknown>): Record<string, unknown> {
  const record = (value: unknown): value is Record<string, unknown> =>
    Boolean(value && typeof value === 'object' && !Array.isArray(value));
  return {
    ...base,
    ...Object.fromEntries(Object.entries(patch).map(([key, value]) =>
      [key, record(value) && record(base[key]) ? overlay(base[key], value) : value])),
  };
}

function fixture(path: string) {
  return source['GET ' + path] as Record<string, unknown> | undefined;
}

function fixturePath(req: Request, path: string) {
  if (path === '/news') return '/news?limit=20';
  if (path === '/news/stories') return '/news/stories?limit=10';
  if (path === '/weather') return '/weather?city=' + (req.query.city ?? 'tallinn');
  if (path === '/markets') return '/markets?symbols=TAL1T,AAPL';
  if (path === '/electricity') return '/electricity?day=' + (req.query.day ?? 'today');
  if (path === '/electricity/window') return '/electricity/window?hours=3&day=' + (req.query.day ?? 'today');
  if (path === '/electricity/forecast/best-days') return path + '?hours=3';
  if (path === '/currency/history') return path + '?code=USD&days=30';
  if (path === '/markets/heatmap' || path === '/markets/movers') return path + '?universe=' + (req.query.universe ?? 'baltic');
  if (path === '/signals/macro') return path + '?region=' + (req.query.region ?? 'ee');
  if (path === '/layers/:id') return req.path + '?zoom=3';
  if (path === '/public/intro') return path + '?lang=' + (req.query.lang ?? 'et');
  if (path === '/releases') return path + '?channel=stable&limit=10';
  if (path === '/me/agenda' || path === '/devices/:id/agenda') return req.path + '?days=2';
  if (path === '/transport/stops/:id' || path === '/devices/:id/feed') return req.path;
  return path;
}

const app = express();
app.disable('x-powered-by');
if (hosted) {
  app.set('trust proxy', 1);
  app.use('/api/v1', rateLimit({ windowMs: 60_000, limit: 280, standardHeaders: 'draft-8', legacyHeaders: false }));
  app.use('/api/v1/auth', rateLimit({ windowMs: 60_000, limit: 15, standardHeaders: 'draft-8', legacyHeaders: false }));
}
app.use(cookieParser(), express.json({ limit: '128kb' }));
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (origin && origin !== site && (hosted || origin !== 'http://127.0.0.1:' + webPort)) {
    fail(res, 403, 'FORBIDDEN', 'Open the demo using its local address.');
    return;
  }
  res.set('Cache-Control', 'no-store');
  next();
});
app.get(['/health', '/api/v1/health'], (_req, res) =>
  res.json({ status: 'ok', mode: 'mock', database: hosted ? 'ok' : 'not-used', upstreams: [] }),
);
app.get('/health/ready', async (_req, res) => {
  try {
    if (hosted) await db.$queryRawUnsafe('SELECT 1');
    res.json({ status: 'ready' });
  } catch { res.status(503).json({ status: 'not-ready' }); }
});
app.get('/api/openapi.json', (_req, res) => res.json(openApiDocument));
app.use('/api/v1', basemapRouter);
app.get('/api/v1/coverage/world.geojson', (_req, res) =>
  res.json(apiExamples.responses['GET /coverage/world.geojson'] ?? { type: 'FeatureCollection', features: [] }),
);

app.use('/api/v1', (req, res) => {
  for (const [id, session] of sessions) if (session.expires < Date.now()) sessions.delete(id);
  for (const [id, expiry] of remotes) if (expiry < Date.now()) remotes.delete(id);
  const sessionId = req.cookies.hommik_presentation as string | undefined;
  const session = sessionId ? sessions.get(sessionId) : undefined;
  const remoteSession = remotes.has(req.cookies.hommik_presentation_remote);
  let user = session?.user;
  const endpoint = findEndpoint(req.method, req.path);
  const key = endpoint ? exampleKey(endpoint) : '';
  if (!endpoint) {
    fail(res, 404, 'NOT_FOUND', 'No demo response for this path.');
    return;
  }
  if (!user && !publicDataPath(req.path)) {
    fail(res, 401, 'AUTH_REQUIRED', 'Sign in with the local demo account.');
    return;
  }
  if (req.path.startsWith('/admin')) {
    fail(res, 403, 'FORBIDDEN', 'Administration is available in full mode.');
    return;
  }
  if (req.path.startsWith('/remote/') && !remoteSession) {
    fail(res, 401, 'AUTH_REQUIRED', 'Open the presentation remote link first.');
    return;
  }
  if (hosted && !['GET', 'HEAD'].includes(req.method) &&
      !['POST /auth/login', 'POST /auth/logout', 'POST /onboarding/drafts', 'PUT /onboarding/drafts/:id/steps/:step'].includes(key)) {
    fail(res, 403, 'FORBIDDEN', 'The public presentation uses read-only sample data.');
    return;
  }
  const input = endpoint.body?.safeParse(req.body ?? {});
  if (input?.success === false) {
    fail(res, 400, 'VALIDATION_ERROR', 'Check the supplied demo fields.');
    return;
  }
  const body = (input?.data ?? req.body ?? {}) as Record<string, unknown>;
  let value = structuredClone(apiExamples.responses[key]);
  const captured = fixture(fixturePath(req, endpoint.path)) ??
    (endpoint.path === '/weather' ? fixture('/weather?city=tallinn') : undefined);
  if (req.method === 'GET' && captured)
    value = /^\/(?:news|weather|electricity|me\/agenda|devices\/[^/]+\/(?:agenda|feed)|screen|events|layers|nameday)/.test(req.path)
      ? liveDates(captured) : structuredClone(captured);

  if (key === 'POST /auth/register' || key === 'POST /auth/login' || key === 'GET /auth/me') {
    const email = String(body.email ?? '').toLowerCase();
    if (key === 'POST /auth/register') {
      if (accounts.has(email)) {
        fail(res, 409, 'EMAIL_ALREADY_REGISTERED', 'This demo email is already in use.');
        return;
      }
      user = { ...demoUser, id: randomUUID(), email, displayName: String(body.displayName) };
      accounts.set(email, { user, passwordHash: bcrypt.hashSync(String(body.password), 10) });
    } else if (key === 'POST /auth/login') {
      const account = accounts.get(email);
      if (!account || !bcrypt.compareSync(String(body.password), account.passwordHash)) {
        fail(res, 401, 'INVALID_CREDENTIALS', 'Incorrect local demo email or password.');
        return;
      }
      user = account.user;
    }
    if (!user) {
      fail(res, 401, 'AUTH_REQUIRED', 'Sign in with the local demo account.');
      return;
    }
    if (req.method === 'POST') {
      const token = randomBytes(24).toString('base64url');
      sessions.set(token, { user, expires: Date.now() + ttl });
      setCookie(res, 'hommik_presentation', token);
    }
    value = { user, redirectTo: '/' };
  } else if (key === 'POST /auth/logout') {
    if (sessionId) sessions.delete(sessionId);
    res.clearCookie('hommik_presentation', { path: '/' });
  } else if (key === 'GET /time') {
    const now = clock();
    value = { serverTime: now.toUTC().toISO(), unixMs: now.toMillis(), timezone, utcOffsetMinutes: now.offset, isDst: now.isInDST, nextDstChange: null };
  } else if (key === 'GET /nameday') {
    value = { ...(value as Record<string, unknown>), date: req.query.date ?? today() };
  } else if (key === 'GET /calendar/today') {
    const now = clock();
    const date = now.toISODate()!;
    const events = [...holidaysForYear(now.year), ...holidaysForYear(now.year + 1)];
    const nextHoliday = events.find(holiday => holiday.date >= date) ?? null;
    value = {
      date, names: fixture('/nameday')?.names ?? [],
      holidays: events.filter(holiday => holiday.date === date), nextHoliday,
      daysUntilNextHoliday: nextHoliday ? Math.round(DateTime.fromISO(nextHoliday.date, { zone: timezone }).diff(now.startOf('day'), 'days').days) : null,
      updatedAt: now.toUTC().toISO(), stale: false,
    };
  } else if (key === 'GET /electricity/window') {
    const day = req.query.day === 'tomorrow' ? 'tomorrow' : 'today';
    const prices = fixture('/electricity?day=' + day)?.prices as FinalSlot[] | undefined;
    const hours = Number(req.query.hours ?? 3);
    const result = prices && Number.isInteger(hours) && hours >= 1 && hours <= 24 ? finalWindow(prices, hours) : null;
    if (!result) {
      fail(res, 404, 'WINDOW_UNAVAILABLE', 'No fixture covers that duration.');
      return;
    }
    const { hours: _hours, ...window } = result;
    value = liveDates({ ...window, ...windowUnits(window.avgPrice) });
  } else if (key === 'GET /stream') {
    if (hosted && feedStreams.size >= 50) { res.status(503).end(); return; }
    res.set({ 'Content-Type': 'text/event-stream; charset=utf-8', Connection: 'keep-alive' });
    res.flushHeaders();
    res.write(': demo stream\n\n');
    feedStreams.add(res);
    const heartbeat = setInterval(() => res.write(': heartbeat\n\n'), 25000);
    res.on('close', () => { clearInterval(heartbeat); feedStreams.delete(res); });
    return;
  } else if (key === 'GET /r/:token') {
    if (req.path !== '/r/' + remoteCode) {
      fail(res, 404, 'NOT_FOUND', 'Use the presentation remote link in the README.');
      return;
    }
    const token = randomBytes(24).toString('base64url');
    remotes.set(token, Date.now() + ttl);
    setCookie(res, 'hommik_presentation_remote', token);
    value = { ...(liveDates(value) as object), deviceId: presentationDisplayId, expiresAt: new Date(Date.now() + ttl).toISOString() };
  } else if (key === 'GET /remote/:deviceId') {
    value = { ...(liveDates(value) as object), deviceId: presentationDisplayId, name: 'Köögi ekraan', attention: [],
      nowShowing: [{ sceneId: 'demo-electricity', title: 'Elekter', shownAt: new Date().toISOString(), phoneUrl: site + '/elekter' }],
      profile: remoteProfile, expiresAt: new Date(Date.now() + ttl).toISOString() };
  } else if (key === 'PATCH /remote/:deviceId/profile' || key === 'POST /remote/:deviceId/undo') {
    if (key.startsWith('PATCH')) {
      previousRemote = remoteProfile;
      remoteProfile = overlay(remoteProfile, body);
    } else if (previousRemote) {
      remoteProfile = previousRemote;
      previousRemote = null;
    }
    value = { ...(liveDates(value) as object), profile: remoteProfile };
    for (const stream of feedStreams)
      stream.write('id: ' + streamId() + '\nevent: profile.changed\ndata: ' + JSON.stringify(apiExamples.events['profile.changed']) + '\n\n');
  } else if (key === 'GET /devices/:id/remote-qr') {
    value = { ...(liveDates(value) as object), url: site + '/r/' + remoteCode };
  } else if (key === 'POST /onboarding/drafts' || key === 'POST /setup/draft') {
    const draftId = randomUUID();
    const draftToken = randomBytes(32).toString('hex');
    if (drafts.size >= 200) drafts.delete(drafts.keys().next().value!);
    drafts.set(draftId, { token: draftToken, revision: 0, steps: {} });
    value = { draftId, draftToken };
  } else if (req.path.startsWith('/onboarding/drafts/')) {
    const [, , , draftId, action, step] = req.path.split('/');
    const draft = draftId ? drafts.get(draftId) : undefined;
    if (!draft || req.get('x-hommik-draft-token') !== draft.token) {
      fail(res, 404, 'NOT_FOUND', 'Start a new local registration draft.');
      return;
    }
    if (action === 'steps' && step && req.method === 'PUT') {
      draft.steps[step] = body.data ?? body;
      draft.revision++;
      value = { ...(value as object), draftId, revision: draft.revision };
    } else if (action === 'preview') {
      const preview = value as Record<string, unknown>;
      const location = draft.steps.location as { cityId?: string } | undefined;
      const weather = fixture('/weather?city=' + (location?.cityId ?? 'tartu'));
      const prices = fixture('/electricity?day=today');
      const news = fixture('/news?limit=20');
      value = liveDates({
        ...preview, layout: req.query.layout ?? preview.layout, revision: draft.revision,
        city: weather?.city ?? preview.city, weather: weather ?? preview.weather,
        electricity: prices ?? preview.electricity, news: Array.isArray(news?.items) ? news.items.slice(0, 3) : [],
      });
    }
  } else if (key === 'GET /devices/:id/feed') {
    const next = value as Record<string, unknown>;
    const now = Date.now();
    value = {
      ...next, generatedAt: new Date(now).toISOString(), validUntil: new Date(now + ttl).toISOString(),
      ownerLeaseExpiresAt: new Date(now + ttl).toISOString(),
    };
    res.set('X-Server-Time-Ms', String(now));
  }

  if (endpoint.status === 204) {
    res.status(204).end();
    return;
  }
  if (value === undefined) {
    fail(res, 404, 'NOT_FOUND', 'This local demo has no fixture for the operation.');
    return;
  }

  if (supportsCanonical(endpoint) && wantsCanonical(req)) {
    res.type(CANONICAL_JSON);
    // Some views require persisted cursors. Use the existing canonical fixture for those views.
    try {
      value = canonicalResponse(endpoint, value, req, res);
    } catch {
      value = canonicalExamples[key] ?? value;
    }
  }
  res.status(endpoint.status ?? 200).json(value);
});
if (hosted) {
  const dist = fileURLToPath(new URL('../../frontend/dist/', import.meta.url));
  app.use(express.static(dist));
  app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => res.sendFile('index.html', { root: dist }));
}
app.use((_req, res) => fail(res, 404, 'NOT_FOUND', 'Open the app at ' + site));
app.use((error: unknown, _req: Request, res: Response, _next: express.NextFunction) => {
  console.error('Demo request:', error instanceof Error ? error.name : 'unknown error');
  fail(res, 400, 'VALIDATION_ERROR', 'The demo could not read this request.');
});
app.listen(apiPort, hosted ? '0.0.0.0' : '127.0.0.1', () => console.log('Presentation ready for ' + site));
