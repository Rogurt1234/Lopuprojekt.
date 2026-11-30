import { writeFile } from 'node:fs/promises';
import { format, resolveConfig } from 'prettier';
process.env.SESSION_SECRET ??= 'documentation-generator-secret-over-32-characters';
const { endpoints, openApiDocument } = await import('../src/api/schemas.js');
const queries: Record<string, string> = {
  '/layers/:id': '?bbox=20,53,32,66',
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
const bodies: Record<string, object> = {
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
  '# Every Hommik endpoint: curl examples\n\nGenerated from the runtime Zod route registry. Commands use Bash quoting; use `curl.exe` on Windows and JSON files with `--data-binary @body.json` if native quoting interferes.\n\nStart the real server with `npm run dev`, register using the example request, then log in with that account. Replace the example password before real use. `cookies.txt` stores the session. Replace `ARTICLE_ID` / `ID` with actual IDs from preceding GET/POST responses. Admin routes require an account listed in `ADMIN_EMAILS`. Web Push needs a real browser subscription and configured VAPID; it returns 503 while disabled. SMTP email is off by default. Use `dev:mock` only when fixtures are wanted.\n\n';
for (const endpoint of endpoints) {
  const path =
    endpoint.path
      .replace(':symbol', 'AAPL')
      .replace(':articleId', 'ARTICLE_ID')
      .replace(':stopId', '1627')
      .replace(':iso2', 'FI')
      .replace(/:id(?=\?|$)/, endpoint.path === '/layers/:id' ? 'earthquakes' : 'ID')
      .replace(':id', 'ID') + (queries[endpoint.path] ?? '');
  const auth =
    endpoint.auth || endpoint.path.startsWith('/auth/') ? ' -b cookies.txt -c cookies.txt' : '';
  const body = bodies[`${endpoint.method} ${endpoint.path}`];
  markdown += `## ${endpoint.method.toUpperCase()} /api/v1${endpoint.path}\n\n\`\`\`sh\ncurl -i${endpoint.stream ? ' -N' : ''}${auth} -X ${endpoint.method.toUpperCase()}${body ? ` -H 'Content-Type: application/json' --data '${JSON.stringify(body)}'` : ''} 'http://localhost:3001/api/v1${path}'\n\`\`\`\n\n`;
}
for (const path of ['/health', '/api/openapi.json', '/api/docs/'])
  markdown += `## GET ${path}\n\n\`\`\`sh\ncurl -i 'http://localhost:3001${path}'\n\`\`\`\n\n`;
const options = (await resolveConfig('API_EXAMPLES.md')) ?? {};
await writeFile('API_EXAMPLES.md', await format(markdown, { ...options, parser: 'markdown' }));
await writeFile(
  'openapi.json',
  await format(JSON.stringify(openApiDocument()), { ...options, parser: 'json' }),
);
console.log(`Generated ${endpoints.length + 3} endpoint examples and OpenAPI 3.1.`);
