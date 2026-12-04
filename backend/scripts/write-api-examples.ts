import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
process.env.SESSION_SECRET ??= 'documentation-generator-secret-over-32-characters';
const { endpoints, openApiDocument } = await import('../src/api/schemas.js');
const { assertApiExamples } = await import('../src/api/examples.js');
const { streamSchemas } = await import('../src/api/v3-schemas.js');
assertApiExamples(endpoints, streamSchemas);
const { canonicalModel, supportsCanonical } = await import(
  '../src/api/conventions/representation.js'
);
const { canonicalExamples } = await import('../src/api/conventions/openapi.js');
const { assertNativePageCoverage } = await import('../src/api/conventions/pages.js');
const { assertCataloguePolicies } = await import('../src/api/conventions/catalogues.js');
const { assertHistoryPolicies } = await import('../src/api/conventions/histories.js');
const { assertViewPolicies } = await import('../src/api/conventions/views.js');
assertNativePageCoverage(endpoints);
assertCataloguePolicies(endpoints);
assertHistoryPolicies(endpoints);
assertViewPolicies(endpoints);
for (const endpoint of endpoints.filter(supportsCanonical))
  canonicalModel(endpoint).schema.parse(
    canonicalExamples[endpoint.method.toUpperCase() + ' ' + endpoint.path],
  );
const queries: Record<string, string> = {
  '/admin/classifiers/accuracy': '?kind=category&limit=20',
  '/events/:id/briefing/audio': '?lang=et',
  '/me/digest/today/audio': '?lang=et',
  '/news/:id/translation': '?language=et',
  '/releases': '?channel=stable&limit=20',
  '/devices/:id/releases': '?version=7.2.5&channel=stable',
  '/email/unsubscribe': '?token=TOKEN_FROM_EMAIL',
  '/admin/email/deliveries': '?status=failed&limit=20',
  '/admin/email/suppressions': '?reason=hard_bounce&limit=20',
  '/admin/analytics': '?from=2026-12-01&to=2026-12-04',
  '/admin/classifier-examples': '?kind=category&limit=50',
  '/me/feedback': '?limit=50',
  '/admin/data-quality': '?hours=24&sourceId=err-et',
  '/admin/data-quality/alerts': '?status=open&limit=50',
  '/admin/feature-flags/evaluate': '?key=device.broadcasts&deviceId=DEVICE_ID',
  '/admin/users': '?search=USER_EMAIL',
  '/admin/devices': '?paired=true&online=true',
  '/admin/jobs': '?name=news&status=failed',
  '/weather/nowcast': '?lat=59.437&lon=24.754',
  '/weather/nature': '?city=tallinn',
  '/calendar/holidays': '?year=2026&language=et',
  '/transport/airport': '?direction=departures',
  '/electricity/forecast': '?days=7',
  '/electricity/forecast/summary': '?language=et&days=7',
  '/electricity/forecast/best-days': '?hours=3&kwh=6',
  '/me/agenda': '?date=2026-12-01&days=7',
  '/devices/:id/agenda': '?date=2026-12-01&days=1',
  '/layers/:id': '?bbox=20,53,32,66&zoom=5',
  '/cities/nearest': '?lat=59.437&lon=24.7536',
  '/devices/:id/update': '?version=7.0.0&channel=stable',
  '/countries/:iso2/timeline': '?from=2026-11-01&to=2026-12-01',
  '/signals/macro': '?region=ee',
  '/timeline/summary': '?from=2026-11-29&to=2026-12-01&bucket=hour',
  '/news': '?sort=top&region=world&limit=20',
  '/search': '?q=energia',
  '/markets/search': '?q=apple',
  '/markets/:symbol': '?range=1M',
  '/events': '?minImportance=30&limit=100',
  '/events/:id/briefing': '?language=et',
  '/stream': '?symbols=AAPL,MSFT&lastEventId=0',
  '/markets/:symbol/candles': '?range=1M&interval=1d',
  '/markets/heatmap': '?universe=baltic',
  '/markets/movers': '?universe=us&limit=10',
  '/markets/:symbol/news': '?limit=20',
  '/markets/compare': '?symbols=AAPL,MSFT&range=1Y',
  '/markets/whatif': '?symbol=AAPL&amount=1000&date=2025-01-02',
  '/electricity/cost': '?kwh=2&durationMinutes=90&day=today',
  '/electricity/stats': '?period=week',
  '/currency/convert': '?from=EUR&to=USD&amount=100',
  '/currency/history': '?code=USD&days=30',
  '/weather/compare': '?cities=tallinn,tartu',
  '/transport/stops': '?q=Estonia',
  '/transport/departures': '?stopId=1627',
};
import experimentFixture from '../src/mocks/data/v18-experiments.json' with { type: 'json' };
import releaseFixture from '../src/mocks/data/v19-releases.json' with { type: 'json' };
import translationFixture from '../src/mocks/data/v20-translations.json' with { type: 'json' };
const bodies: Record<string, object> = {
  'post /admin/classifiers/retrain': { mode: 'evaluate' },
  'post /devices/:id/story-summary': { storyId: 'STORY_ID' },
  'post /devices/:id/coverage': { storyId: 'STORY_ID' },
  'post /devices/:id/narration': { kind: 'digest' },
  'post /news/translations': translationFixture.input,
  'post /devices/:id/translations': translationFixture.input,
  'post /admin/releases': releaseFixture.input,
  'post /devices/:id/releases/:releaseId/seen': releaseFixture.seen,
  'post /admin/experiments': experimentFixture.input,
  'patch /admin/experiments/:id': experimentFixture.patch,
  'post /me/experiments/:id/events': {
    ...experimentFixture.event,
    day: '2026-12-04',
  },
  'post /devices/:id/experiments/:experimentId/events': {
    ...experimentFixture.event,
    day: '2026-12-04',
  },
  'put /me/push-settings': {
    categories: { electricity: true, world: false },
    quietHours: { from: '23:00', to: '07:00' },
  },
  'put /me/email-settings': {
    categories: { digest: true, alerts: false, invites: true, weeklyRecap: false },
  },
  'post /email/unsubscribe': { confirm: true },
  'post /email/bounces': {
    eventId: '33333333-2222-4333-8444-555555555555',
    deliveryId: '11111111-2222-4333-8444-555555555555',
    type: 'hard',
    occurredAt: '2026-12-03T08:00:00.000Z',
  },
  'put /me/analytics-settings': { enabled: true },
  'post /analytics/events': {
    batchId: 'ed928ab5-0439-41b8-8ee8-e4ee9a763b60',
    consented: true,
    events: [
      {
        kind: 'feature.use',
        feature: 'weather',
        scene: null,
        occurredAt: '2026-12-04T07:30:00+02:00',
        count: 1,
      },
    ],
  },
  'post /devices/:id/analytics/events': {
    batchId: 'fb63df14-a839-4a2d-b547-86a3f245be5d',
    consented: true,
    events: [
      {
        kind: 'scene.view',
        feature: 'weather',
        scene: 'weather',
        occurredAt: '2026-12-04T07:30:00+02:00',
        count: 1,
      },
    ],
  },
  'post /me/feedback': {
    requestId: 'f7da7a90-2035-491f-a89a-a32bd3f76695',
    itemType: 'article',
    itemId: 'ARTICLE_ID',
    issue: 'category',
    comment: 'Please review the category.',
    context: {
      title: null,
      sourceId: null,
      expectedCategory: 'science',
      expectedCountry: null,
      expectedPriceCentsKwh: null,
    },
  },
  'post /devices/:id/feedback': {
    requestId: 'd53414b6-86f1-4984-88fb-f2eeb8bd7c83',
    itemType: 'weather',
    itemId: 'tallinn',
    issue: 'other',
    comment: 'Please review these readings.',
    context: {
      title: null,
      sourceId: null,
      expectedCategory: null,
      expectedCountry: null,
      expectedPriceCentsKwh: null,
    },
  },
  'put /admin/feedback/:id/label': {
    articleId: 'ARTICLE_ID',
    correction: { kind: 'category', category: 'science' },
  },
  'post /admin/data-quality/alerts/:id/ack': {},
  'patch /admin/users/:id': { disabled: true, reason: 'security' },
  'post /admin/jobs/:name/runs': {},
  'post /admin/feature-flags': {
    key: 'device.broadcasts',
    environment: 'development',
    scopeType: 'device',
    scopeId: 'DEVICE_ID',
    enabled: true,
    rolloutPercent: 100,
  },
  'put /admin/feature-flags/:id': {
    key: 'device.broadcasts',
    environment: 'development',
    scopeType: 'device',
    scopeId: 'DEVICE_ID',
    enabled: false,
    rolloutPercent: 100,
  },
  'post /admin/broadcasts': {
    target: { kind: 'selected', deviceIds: ['DEVICE_ID'] },
    text: { et: 'Teade', en: 'Notice', ru: 'Объявление' },
    expiresAt: '2026-12-05T00:00:00Z',
  },
  'put /admin/curated-stories/:storyId': {
    mode: 'pin',
    priority: 50,
    expiresAt: '2026-12-05T00:00:00Z',
  },
  'patch /admin/feedback/:id': { status: 'reviewed' },
  'post /me/devices/:id/log-consents': { durationMinutes: 10 },
  'post /admin/devices/:id/log-requests': { consentId: 'OWNER_GRANTED_CONSENT_ID' },
  'post /devices/:id/log-requests/:requestId/result': {
    status: 'completed',
    reason: null,
    records: [],
  },
  'put /me/forecast-settings': { notifyChanges: true, minChangeCentsKwh: 2, minChangePercent: 25 },
  'post /me/calendars/ics': {
    name: 'My calendar',
    url: 'https://YOUR_CALENDAR_HOST/private.ics',
    color: '#10B981',
    displayOnDevices: false,
  },
  'post /me/calendars/oauth/:provider/start': { name: 'My calendar', color: '#3B82F6' },
  'post /me/calendars/oauth/:provider/complete': {
    code: 'PROVIDER_CODE',
    state: '64_HEX_CHAR_STATE_FROM_START',
  },
  'patch /me/calendars/connections/:id': { householdId: null, displayOnDevices: true },
  'post /me/calendars/connections/:id/events': {
    requestId: '1a009450-e0ed-45fd-b5c6-bc36cc3231ea',
    title: 'Meeting',
    from: '2026-12-02T10:00:00Z',
    to: '2026-12-02T11:00:00Z',
  },
  'post /me/households': { name: 'Our household' },
  'patch /households/:id': { name: 'Our home' },
  'post /households/:id/transfer': { userId: 'VERIFIED_MEMBER_ID' },
  'post /households/:id/invites': { email: 'invited@example.com' },
  'post /me/household-invites/accept': { token: '64_HEX_CHAR_TOKEN_FROM_EMAIL' },
  'put /households/:id/devices/:deviceId': {},
  'post /households/:id/lists': { name: 'Shopping', kind: 'shopping' },
  'patch /households/:id/lists/:listId': { name: 'Groceries', version: 1 },
  'post /households/:id/lists/:listId/items': { text: 'Milk', quantity: '2 l' },
  'patch /households/:id/lists/:listId/items/:itemId': { done: true, version: 1 },
  'post /households/:id/notes': { text: 'Walk the dog', pinned: true },
  'patch /households/:id/notes/:noteId': { text: 'Dog has been walked', version: 1 },
  'post /households/:id/reminders': {
    title: 'Water plants',
    schedule: {
      startDate: '2026-12-01',
      time: '08:00',
      timezone: 'Europe/Tallinn',
      repeat: 'weekly',
      weekdays: [1, 5],
      monthDay: null,
    },
  },
  'patch /households/:id/reminders/:reminderId': { enabled: false, version: 1 },
  'post /households/:id/notices/:noticeId/read': {},
  'post /me/parcels': { carrier: 'omniva', label: 'Order', trackingCode: 'YOUR_TRACKING_CODE' },
  'post /devices/:id/household/actions': {
    kind: 'item.update',
    listId: 'LIST_ID',
    itemId: 'ITEM_ID',
    version: 1,
    done: true,
  },
  'put /me/integrations/homeassistant': {
    url: 'http://192.168.1.2:8123/',
    transport: 'agent',
    deviceId: 'DEVICE_ID',
    token: 'YOUR_LONG_LIVED_HA_TOKEN',
    indoorTemperatureEntityId: 'sensor.living_room_temperature',
    indoorHumidityEntityId: 'sensor.living_room_humidity',
  },
  'post /me/integrations/homeassistant/services': {
    requestId: 'c890f462-88ee-4cb0-97ec-ddd25d2e195e',
    entityId: 'switch.boiler',
    action: 'toggle',
  },
  'post /me/integrations/shelly': {
    deviceId: 'DEVICE_ID',
    url: 'http://192.168.1.50/',
    name: 'Boiler',
  },
  'post /me/integrations/shelly/discover': { deviceId: 'DEVICE_ID' },
  'post /me/integrations/shelly/:id/switch': {
    requestId: '16c2f727-19f2-4e31-8970-5a5cc2182da5',
    entityId: 'switch:0',
    action: 'off',
  },
  'post /me/automations': {
    integrationId: 'INTEGRATION_ID',
    entityId: 'switch:0',
    name: 'Boiler',
    kind: 'cheapest_hours',
    params: { hours: 4, powerKw: 2, minOnMinutesPerDay: 30, maxRuntimeMinutes: 120 },
  },
  'patch /me/automations/:id': { name: 'Boiler — four cheapest hours', params: { hours: 4 } },
  'post /me/automations/:id/override': { mode: 'auto' },
  'post /devices/:id/home/actions': {
    integrationId: 'INTEGRATION_ID',
    requestId: '8d9dc9e0-c7bb-4a2d-b1ab-d192a11c9937',
    entityId: 'switch:0',
    action: 'off',
  },
  'post /devices/:id/automations/:ruleId/override': { mode: 'auto' },
  'post /devices/:id/home-commands/claim': {},
  'post /devices/:id/home-commands/:commandId/result': {
    claimToken: 'CLAIM_UUID',
    success: false,
    errorCode: 'HOME_PROVIDER_UNAVAILABLE',
  },
  'post /auth/verify-email': { token: 'EMAIL_TOKEN' },
  'post /auth/resend-verification': { email: 'new.person@example.com' },
  'post /auth/forgot': { email: 'new.person@example.com' },
  'post /auth/reset': { token: 'RESET_TOKEN', password: 'River-7!Cedar_Moss_39' },
  'delete /me': { password: 'a-private-password-123' },
  'put /onboarding/steps/:stepId': { data: { language: 'et', theme: 'dark' } },
  'post /onboarding/preview': { preferences: { news: { regionBalance: 60 } } },
  'put /me/energy-settings': {
    operator: 'elektrilevi',
    package: 'vork-2',
    fuseAmps: 25,
    monthlyConsumptionKwh: 250,
  },
  'post /admin/tariffs/components': {
    code: 'renewable',
    name_et: 'Taastuvenergia tasu',
    name_en: 'Renewable energy fee',
    unit: 'c/kWh',
    valueExVat: 0.84,
    validFrom: '2025-12-31T22:00:00Z',
    validTo: '2026-12-31T22:00:00Z',
    sourceUrl: 'https://www.elering.ee/taastuvenergia-tasu',
  },
  'post /admin/tariffs/network': {
    operator: 'elektrilevi',
    operatorName: 'Elektrilevi',
    package: 'vork-2',
    packageName: 'Võrk 2',
    dayRate: 6.07,
    nightRate: 3.51,
    peakRate: null,
    weekendPeakRate: null,
    monthlyFee: [{ phaseCount: 3, fromAmps: 25, toAmps: 25, fixedEur: 9.83, perAmpEur: 0 }],
    rules: {
      timezone: 'Europe/Tallinn',
      day: [
        {
          months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          weekdays: [1, 2, 3, 4, 5],
          from: '07:00',
          to: '22:00',
          clock: 'local',
          holidays: false,
        },
      ],
      peak: [],
      weekendPeak: [],
    },
    validFrom: '2026-05-31T21:00:00Z',
    validTo: null,
    sourceUrl: 'https://www.elektrilevi.ee/et/hinnakirjad',
    approvedSourceUrl: 'https://www.konkurentsiamet.ee/',
  },
  'post /devices/register': {
    hardwareSerial: 'YOUR_HARDWARE_SERIAL',
    appVersion: '7.0.0',
    osVersion: 'Raspberry Pi OS Trixie',
  },
  'post /devices/pair': { code: 'K7Q-4MP' },
  'patch /me/devices/:id': { name: 'Köögi Hommik', room: 'Köök' },
  'put /devices/:id/display-settings': { dayBrightness: 80, nightMode: { brightness: 10 } },
  'post /devices/:id/events': {
    events: [
      {
        id: 'UNIQUE_EVENT_ID',
        type: 'scene.shown',
        sceneId: 'SCENE_ID',
        occurredAt: '2026-12-01T08:00:00Z',
      },
    ],
  },
  'post /devices/:id/heartbeat': {
    appVersion: '7.0.0',
    osVersion: 'Raspberry Pi OS Trixie',
    uptimeSec: 3600,
    cpuTempC: 48,
    freeDiskBytes: 8000000000,
    wifiSignalDbm: -52,
    currentScene: null,
    lastError: null,
  },
  'post /devices/:id/actions': { type: 'identify' },
  'post /devices/:id/actions/:actionId/ack': { status: 'completed' },
  'post /admin/device-releases': {
    version: '7.0.1',
    channel: 'stable',
    downloadUrl: 'https://YOUR_APPROVED_UPDATE_HOST/hommik-7.0.1.tar.gz',
    sha256: 'REPLACE_WITH_64_CHARACTER_SHA256',
    sizeBytes: 1048576,
    rolloutPercent: 0,
  },
  'patch /admin/device-releases/:id': { rolloutPercent: 10 },
  'post /me/alert-rules': {
    type: 'layer',
    params: { layer: 'earthquakes', bbox: [20, 53, 32, 66] },
    minSeverity: 60,
  },
  'put /me/alert-rules': { id: 'RULE_ID', enabled: false },
  'put /me/alert-rules/:id': { enabled: true },
  'delete /me/alert-rules': { id: 'RULE_ID' },
  'post /auth/register': {
    email: 'new.person@example.com',
    password: 'a-private-password-123',
    displayName: 'Mari',
  },
  'post /auth/login': { email: 'new.person@example.com', password: 'a-private-password-123' },
  'put /me/preferences': {
    language: 'et',
    readingHistoryEnabled: true,
    digestEmailEnabled: false,
    layout: ['electricity', 'news', 'weather'],
  },
  'post /me/saved': { articleId: 'ARTICLE_ID' },
  'post /me/history': { articleId: 'ARTICLE_ID' },
  'post /me/news-filters': { kind: 'keyword', value: 'horoskoop' },
  'post /me/alerts': { thresholdCentsKwhWithVat: 5, enabled: true },
  'patch /me/notifications/:id': { read: true },
  'post /me/portfolio': {
    symbol: 'AAPL',
    quantity: 2,
    buyPrice: 150,
    currency: 'USD',
    boughtAt: '2026-01-05',
  },
  'put /me/portfolio/:id': { quantity: 3 },
  'post /me/stops': { stopId: '1627' },
  'post /me/push-subscriptions': {
    endpoint: 'https://fcm.googleapis.com/fcm/send/REAL_BROWSER_ENDPOINT',
    keys: { p256dh: 'REAL_BROWSER_P256DH_KEY', auth: 'REAL_BROWSER_AUTH_KEY' },
  },
};
let markdown =
  '# Every Hommik endpoint: curl examples\n\nGenerated from the runtime Zod route registry. Commands use Bash quoting; use `curl.exe` on Windows and JSON files with `--data-binary @body.json` if native quoting interferes.\n\nStart the real server with `npm run dev`, register using the example request, then log in with that account. Replace the example password before real use. `cookies.txt` stores the session. Replace `ARTICLE_ID` / `ID` with actual IDs from preceding GET/POST responses. Admin routes require verified email and an operator-granted role using admin:grant; eligibility is listed in `ADMIN_EMAILS`. Web Push needs a real browser subscription and configured VAPID; it returns 503 while disabled. SMTP email is off by default. Use `dev:mock` only when fixtures are wanted.\n\n';
markdown +=
  'For a display, save `deviceToken` from registration as `DEVICE_TOKEN` in your shell and replace `ID` in device paths with its `deviceId`. The phone uses account cookies to pair and edit settings. Replace code/token/action/scene IDs and the engagement timestamp with fresh values. Tariff creation examples intentionally overlap seeded current rows and return 409; use newly verified values and validity periods to publish a change. The release example needs a real approved HTTPS host, archive size and checksum before it can be accepted. Media is binary WebP, radar tiles are PNG and short links return a 302 Location. For radar, use an advertised tileUrl from /weather/radar and substitute z/x/y within zoom 0–7.\n\n';
markdown +=
  'For a fresh screen feedback form, capture DEVICE_GENERATION from the generation in device status and send X-Hommik-Generation with the report. Preserve that generation on retries and discard the form on OWNERSHIP_CHANGED or PRIVATE_CONTEXT_CHANGED; never relabel an old comment under a new owner.\n\n';
for (const endpoint of endpoints) {
  const path =
    endpoint.path
      .replace(':symbol', 'AAPL')
      .replace(':articleId', 'ARTICLE_ID')
      .replace(':stopId', '1627')
      .replace(':iso2', 'FI')
      .replace(':stepId', 'display')
      .replace(':actionId', 'ACTION_ID')
      .replace(':experimentId', 'EXPERIMENT_ID')
      .replace(':commandId', 'COMMAND_ID')
      .replace(':ruleId', 'RULE_ID')
      .replace(':key', 'WEBP_SHA256')
      .replace(':code', 'SHORT_CODE')
      .replace(/:id(?=\?|$)/, endpoint.path === '/layers/:id' ? 'earthquakes' : 'ID')
      .replace(':id', 'ID')
      .replace(':provider', 'google')
      .replace(':z', '0')
      .replace(':x', '0')
      .replace(':y', '0')
      .replace(/:([A-Za-z][A-Za-z0-9_]*)/g, (_match, name: string) =>
        name.replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase(),
      ) + (queries[endpoint.path] ?? '');
  const deviceAuth =
    endpoint.path.startsWith('/devices/') &&
    !endpoint.auth &&
    endpoint.path !== '/devices/register';
  const auth =
    endpoint.path === '/email/bounces'
      ? ' -H "X-Hommik-Timestamp: $BOUNCE_TIMESTAMP" -H "X-Hommik-Signature: $BOUNCE_SIGNATURE"'
      : deviceAuth
        ? ' -H "Authorization: Bearer $DEVICE_TOKEN"' +
          (endpoint.headers ? ' -H "X-Hommik-Generation: $DEVICE_GENERATION"' : '')
        : endpoint.auth ||
            endpoint.path.startsWith('/auth/') ||
            endpoint.path.startsWith('/onboarding')
          ? ' -b cookies.txt -c cookies.txt -H \"Origin: http://localhost:5173\"'
          : '';
  const body = bodies[`${endpoint.method} ${endpoint.path}`];
  const shellBody = body ? JSON.stringify(body).replaceAll("'", "'\"'\"'") : '';
  markdown += `## ${endpoint.method.toUpperCase()} /api/v1${endpoint.path}\n\n\`\`\`sh\ncurl -i${endpoint.stream ? ' -N' : ''}${auth} -X ${endpoint.method.toUpperCase()}${body ? ` -H 'Content-Type: application/json' --data '${shellBody}'` : ''} 'http://localhost:3001/api/v1${path}'\n\`\`\`\n\n`;
}
for (const path of [
  '/health',
  '/live',
  '/ready',
  '/health/ready',
  '/api/openapi.json',
  '/api/docs/',
])
  markdown += `## GET ${path}\n\n\`\`\`sh\ncurl -i 'http://localhost:3001${path}'\n\`\`\`\n\n`;
markdown += `## GET /metrics\n\n\`\`\`sh\ncurl -i -H "Authorization: Bearer $METRICS_TOKEN" 'http://localhost:3001/metrics'\n\`\`\`\n\n`;
const examplesPath = fileURLToPath(new URL('../API_EXAMPLES.md', import.meta.url)),
  openApiPath = fileURLToPath(new URL('../openapi.json', import.meta.url)),
  options = (await resolveConfig(examplesPath)) ?? {};
await writeFile(examplesPath, await format(markdown, { ...options, parser: 'markdown' }));
await writeFile(
  openApiPath,
  await format(JSON.stringify(openApiDocument()), { ...options, parser: 'json' }),
);
console.log(`Generated ${endpoints.length + 7} endpoint examples and OpenAPI 3.1.`);
