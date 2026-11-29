# Hommik API contract v2

## Backend audit corrections (v2.1)

The base URL remains `/api/v1`. These changes are recorded before implementation:

- `GET /news` accepts `sort=top|latest`, default `top`. The response stays `{ items:ArticleV2[], nextCursor:string|null, updatedAt, stale }`. `latest` uses strict descending `(publishedAt,id)` pagination. `top` uses a server-persisted, 30-minute ranking snapshot; its opaque cursor binds the snapshot, filters and user so pagination does not repeat articles when scores change. Cross-outlet versions of one event are collapsed in the feed, while `/news/stories` retains the outlets. Ranking uses distinct-outlet importance, six-hour half-life, evergreen/PR demotion and diversity caps. `top` returns fewer items when necessary rather than filling the top ten with a topic flood. Explicit source/category/topic filters still apply; broad-category caps are waived only when that category/topic was explicitly selected. Cluster caps and duplicate suppression always apply. Top-ten broad-category cap is two, top-twenty source cap is three, and no source has more than two consecutive items.
- Authenticated `GET /me/news-filters` → `{ filters:{id:string,kind:'source'|'category'|'keyword',value:string,createdAt:Timestamp}[] }`.
- Authenticated `POST /me/news-filters` accepts `{kind:'source'|'category'|'keyword',value:string}` → 201 `{filter:{id,kind,value,createdAt}}`. Sources and categories must exist; keywords are normalized, 2–100 characters. Filters are idempotent, maximum 100 per user. These implement “Näita vähem”.
- Authenticated `DELETE /me/news-filters/:id` → 204, owner scoped. Preferences do not silently change. Filters apply to both ranked/latest feeds and recommendations; stories/search remain explicit exploration endpoints.
- Admin-only `GET /admin/feeds` → `{feeds:{id,name,feedUrl,active,language,region,category,lastAttemptAt:Timestamp|null,lastSuccessAt:Timestamp|null,lastError:string|null,lastErrorAt:Timestamp|null,newArticles24h:number,newestArticleAt:Timestamp|null,upstreamNewestAt:Timestamp|null,lagging:boolean}[],updatedAt:Timestamp,stale:boolean}`. `newArticles24h` counts first insertions, not refreshed/re-dated articles. A feed is lagging if its upstream has newer items while the newest stored publication is more than an hour old. Fetch attempts are persisted separately from cache hits. Old publication timestamps are never moved forward for an existing article.
- `/health` adds `mode:'real'|'mock'` and `jobsEnabled:boolean` to its existing exact shape. The audit refuses `mode:'mock'`. Fixtures are served only through the `dev:mock` launcher; test harnesses use isolated test databases. Live startup rejects fixture markers/articles/caches, and the cache layer rejects fixture provenance in real mode. Failed upstreams supply cached real data with `stale:true` or a JSON error.
- `GET /admin/jobs` adds `trigger:'manual'|'startup'|'cron'|'audit'` to each job row so a scheduler run can be distinguished from startup or manual work. Historical rows keep `manual`; they are not retroactively called cron runs. Ranked feeds collapse cross-outlet copies; `sort=latest` retains chronological outlet versions. Both category and topic are capped at two in the ranked top ten unless explicitly selected.
- Feed `lagging` identifies newer parsed upstream content that failed to persist while stored content is over an hour old. A successful full ingestion can retain an older original publication date for a known GUID; such re-emissions are not new missing articles. Last historical errors remain visible after recovery.
- Audit-disabled optional Web Push is reported as an expected, schema-validated `503 PUSH_DISABLED`, rather than a successful subscription. No outbound email/push is enabled by the audit. Missing notifications are tested as expected 404 with the error schema. All expected non-2xx outcomes are explicit in audit reports.
- `scripts/audit.ts` enumerates every registered contract endpoint (including auth, writes, health and docs), creates isolated audit-owned account data and cleans it up, validates bodies against the shared Zod schemas, and records before/after Markdown and JSON tables under `verification/`. It reads secrets only from the local environment; reports never contain credentials or cookies.

This is the authoritative contract for the next backend release. It is written before implementation. The HTTP base remains `/api/v1` so the existing frontend can migrate incrementally. Existing fields remain unless explicitly superseded below. All numbers are unformatted JSON numbers. `Timestamp` means ISO 8601 with an offset; `Date` means `YYYY-MM-DD`. Every public data result has `updatedAt: Timestamp` and `stale: boolean` unless its complete shape explicitly omits them. Errors retain `{ "error": { "code": string, "message": string } }` and correct 4xx/5xx statuses. No fabricated production observations; missing history is an empty series, unavailable current values are null.

## v2 shared schemas

```ts
type Meta = { updatedAt: Timestamp; stale: boolean };
type Region = "ee" | "world";
type Category =
  | "politics"
  | "economy"
  | "tech"
  | "science"
  | "sport"
  | "culture"
  | "world";
type ArticleV2 = Article & {
  region: Region;
  category: Category;
  storyId: string | null;
};
type MoneyPrice = {
  priceEurMwh: number;
  priceCentsKwh: number;
  priceCentsKwhWithVat: number;
};
type ElectricitySlot = MoneyPrice & {
  from: Timestamp;
  to: Timestamp;
  price: number;
};
type ElectricityWindow = {
  hours: number;
  from: Timestamp;
  to: Timestamp;
  avgPrice: number;
  avgPriceEurMwh: number;
  avgPriceCentsKwh: number;
  avgPriceCentsKwhWithVat: number;
};
type Instrument = {
  symbol: string;
  name: string;
  exchange: string;
  currency: string;
  kind: "stock" | "etf" | "index" | "crypto" | "commodity";
  providerSymbol: string;
  active: boolean;
};
type QuoteV2 = {
  symbol: string;
  name: string;
  exchange: string;
  price: number;
  currency: string;
  change: number;
  changePct: number;
  sparkline: number[];
};
type Candle = {
  time: Timestamp;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number | null;
};
type Story = {
  id: string;
  title: string;
  lead: ArticleV2;
  articles: ArticleV2[];
  outletCount: number;
  updatedAt: Timestamp;
};
type Alert = {
  id: string;
  thresholdCentsKwhWithVat: number;
  enabled: boolean;
  createdAt: Timestamp;
};
type Notification = {
  id: string;
  type: "electricity";
  title: string;
  body: string;
  createdAt: Timestamp;
  readAt: Timestamp | null;
  alertId: string | null;
};
type HoldingInput = {
  symbol: string;
  quantity: number;
  buyPrice: number;
  currency: string;
  boughtAt: Date;
};
type Holding = HoldingInput & {
  id: string;
  currentPrice: number | null;
  currentValueEur: number | null;
  costEur: number | null;
  profitLossEur: number | null;
  profitLossPct: number | null;
  allocationPct: number | null;
};
type Stop = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  code: string | null;
};
type Holiday = { date: Date; name: string; nameEn: string };
type WeatherExtras = {
  airQuality: {
    pm25: number | null;
    pm10: number | null;
    europeanAqi: number | null;
    alderPollen: number | null;
    birchPollen: number | null;
    grassPollen: number | null;
    available: boolean;
    stale: boolean;
  };
  sun: {
    sunrise: Timestamp;
    sunset: Timestamp;
    dayLengthMinutes: number;
    uvIndexMax: number | null;
  };
  warnings: {
    id: string;
    title: string;
    description: string;
    from: Timestamp | null;
    to: Timestamp | null;
    severity: string;
  }[];
  warningsAvailable: boolean;
  stale: boolean;
};
type DigestContent = {
  stories: Story[];
  weather: object | null;
  electricity: ElectricityWindow | null;
  portfolioChangeEur: number | null;
  unavailable: string[];
};
```

`DigestContent.weather` is exactly the existing `/weather` response or null. Source-provided fields missing from an observation stay null. Electricity values exclude distribution/network charges; VAT is configured using `ELECTRICITY_VAT_RATE=0.24`. Legacy `price` and `avgPrice` remain EUR/MWh. Hourly averages are duration weighted and require a complete local hour; repeated autumn hours have different UTC offsets/timestamps. Day selection always uses Europe/Tallinn. Duplicate or overlapping upstream slots are rejected/deduplicated before averages. Current price is the slot containing the actual current instant.

## Phase 0 endpoint changes

| Method and path                                                      | Exact successful JSON response / input                                                                                                                                                                                                           |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET /electricity?day=today\|tomorrow                                 | `{ area:'ee', unit:'EUR/MWh', resolutionMinutes:15\|60, vatRate:number, current:ElectricitySlot\|null, prices:ElectricitySlot[], hourlyAverage:ElectricitySlot[], cheapestWindow:ElectricityWindow\|null, available:boolean, updatedAt, stale }` |
| GET /electricity/window?hours=3&day=today                            | `{ from, to, avgPrice, avgPriceEurMwh, avgPriceCentsKwh, avgPriceCentsKwhWithVat }`; hours 1–24                                                                                                                                                  |
| GET /news?region=ee\|world&category=&source=&topic=&cursor=&limit=20 | `{ items:ArticleV2[], nextCursor:string\|null, updatedAt, stale }`; limit 1–100; old topic filter retained; cursor is strict descending `(publishedAt,id)`                                                                                       |
| GET /news/sources                                                    | `{ sources:{ id,name,language:'et'\|'en',region:Region,category:Category }[] }`                                                                                                                                                                  |
| GET /markets?symbols=                                                | `{ quotes:QuoteV2[], updatedAt, stale }`; up to 100 symbols; omitted query uses the user's/default catalog watchlist                                                                                                                             |
| GET /markets/search?q=                                               | `{ instruments:Instrument[], updatedAt, stale }`; q 0–100 characters, case-insensitive symbol/company matching, maximum 50 results                                                                                                               |
| GET /markets/:symbol?range=intraday\|1M\|6M\|1Y\|5Y                  | `{ instrument:Instrument, quote:QuoteV2\|null, range:string, history:Candle[], updatedAt, stale }`; default 1M; 404 unknown symbol                                                                                                               |

The default catalog contains approximately 40 verified instruments across the Baltic, US/EU, ETFs/indexes, crypto and commodities. Delisted/unresolvable tickers are retained only when marked inactive, never supplied with invented quotes. A provider outage returns stale cache; partial lists omit unavailable symbols and set stale. Provider rate limits trigger a second verified provider when available. History is persisted; unsupported/free-tier history returns only stored real observations. BTC/ETH/SOL use CoinGecko when available, otherwise a verified free alternative documented below. Search is backed by the seeded instrument table and needs no provider credentials.

The current catalog has 47 active symbols. Quote observations accumulate into five-minute and daily OHLC buckets; these contain only prices actually observed by this backend and are replaced/enriched when full provider candles are available. Yahoo daily change uses the prior trading-day close, not the beginning of the chart range. Demo/mock databases are marked internally and cannot be started as a live API. Bootstrap administrator emails apply to matching existing users when running the reference seed, as well as new registrations.

News URL normalization upgrades HTTP, removes fragments/tracking parameters, AMP and mobile variants and trailing slashes while retaining semantic query parameters. Deduplication also compares normalized source/title and title trigram Jaccard similarity above 0.85 within 48 hours. International source region comes from source metadata, never title heuristics. New category names are distinct from legacy topic IDs.

Near-title comparisons are scoped to an outlet so that different outlets' versions remain available for story clustering. The current verified catalog uses DGR1R, ROE1L and EFT1T rather than obsolete/example spellings. Yahoo chart endpoints are the verified independent market fallback; CoinGecko supplies batched EUR crypto observations. Public Yahoo endpoints are undocumented, so failures retain stored history. Tallinn's old `data/stops.xml` returned 404; the verified `data/gtfs.zip` is the stop source and `siri-stop-departures.php` supplies live departures.

## Phase 1 endpoints

All paths below are under `/api/v1`; `/me/*` requires a session. All POST creations return 201, deletes 204, and PUT/PATCH/GET 200 unless specified. Input objects reject unknown fields.

| Method and path                                       | Exact JSON shape                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET /news/stories?limit=20&region=                    | `{ stories:Story[], updatedAt, stale }`; limit 1–100                                                                                                                                                                                                                                                                                                                                                 |
| GET /search?q=&from=&to=&source=&limit=20             | `{ items:ArticleV2[], total:number, updatedAt, stale }`; q 1–200 chars, literal Unicode words, dates inclusive, limit 1–100                                                                                                                                                                                                                                                                          |
| GET /news/trending                                    | `{ topics:{ keyword:string, count:number, baselineDaily:number, growthPct:number }[], updatedAt, stale }`                                                                                                                                                                                                                                                                                            |
| GET /electricity/appliances                           | `{ appliances:{ id:string, name:string, nameEn:string, kwh:number, durationMinutes:number }[], updatedAt, stale }`                                                                                                                                                                                                                                                                                   |
| GET /electricity/cost?kwh=&durationMinutes=&day=today | `{ kwh:number, durationMinutes:number, vatRate:number, now:CostWindow\|null, cheapest:CostWindow\|null, mostExpensive:CostWindow\|null, updatedAt, stale }`; `CostWindow={from,to,avgPriceEurMwh,avgPriceCentsKwhWithVat,costEur,costEurWithVat}`; kWh positive ≤1000, duration 15–1440 in multiples of 15, constant consumption over the duration; now starts at the next complete slot boundary    |
| GET /electricity/stats?period=day\|week\|month        | `{ period:string, from:Timestamp, to:Timestamp, current:PriceStats\|null, previousYear:PriceStats\|null, changePct:number\|null, updatedAt, stale }`; `PriceStats={avgPriceEurMwh,minPriceEurMwh,maxPriceEurMwh,avgPriceCentsKwhWithVat,slotCount:number,coveragePct:number}`; calendar period to date in Tallinn; previous year same elapsed calendar range; partial stored periods report coverage |
| GET /me/alerts                                        | `{ alerts:Alert[] }`                                                                                                                                                                                                                                                                                                                                                                                 |
| POST /me/alerts                                       | input `{ thresholdCentsKwhWithVat:number, enabled?:boolean }` → `{ alert:Alert }`; threshold -1000–1000, maximum 20 per user                                                                                                                                                                                                                                                                         |
| DELETE /me/alerts/:id                                 | 204; scoped to owner                                                                                                                                                                                                                                                                                                                                                                                 |
| GET /me/notifications                                 | `{ notifications:Notification[] }`; newest 100                                                                                                                                                                                                                                                                                                                                                       |
| PATCH /me/notifications/:id                           | input `{ read:boolean }` → `{ notification:Notification }`                                                                                                                                                                                                                                                                                                                                           |
| GET /push/key                                         | `{ enabled:boolean, publicKey:string\|null }`                                                                                                                                                                                                                                                                                                                                                        |
| POST /me/push-subscriptions                           | input `{ endpoint:string, keys:{ p256dh:string,auth:string } }` → `{ id:string }`; push optional, 503 when disabled                                                                                                                                                                                                                                                                                  |
| DELETE /me/push-subscriptions/:id                     | 204                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET /me/portfolio                                     | `{ holdings:Holding[], totalCostEur:number, totalValueEur:number, profitLossEur:number, profitLossPct:number\|null, partial:boolean, updatedAt, stale }`; totals cover valued holdings; partial when any quote/FX missing; EUR conversion uses latest ECB rates                                                                                                                                      |
| POST /me/portfolio                                    | input HoldingInput → `{ holding:{ id,symbol,quantity,buyPrice,currency,boughtAt } }`                                                                                                                                                                                                                                                                                                                 |
| PUT /me/portfolio/:id                                 | partial HoldingInput → `{ holding:{ id,symbol,quantity,buyPrice,currency,boughtAt } }`                                                                                                                                                                                                                                                                                                               |
| DELETE /me/portfolio/:id                              | 204                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET /currency/convert?from=EUR&to=USD&amount=1        | `{ from:string,to:string,amount:number,rate:number,convertedAmount:number,date:Date,updatedAt,stale }`; amount finite, absolute ≤1e12; supported ECB codes                                                                                                                                                                                                                                           |
| GET /currency/history?code=USD&days=30                | `{ base:'EUR',code:string,history:{date:Date,rate:number}[],updatedAt,stale }`; days 1–1826, actual reference/business dates only                                                                                                                                                                                                                                                                    |
| GET /weather?city=                                    | existing weather response plus `extras:WeatherExtras`                                                                                                                                                                                                                                                                                                                                                |
| GET /weather/compare?cities=tallinn,tartu             | `{ cities:WeatherComparison[],updatedAt,stale }`; 1–5 canonical IDs; `WeatherComparison={city:City,current:existingCurrent\|null,extras:WeatherExtras\|null,error:string\|null}`                                                                                                                                                                                                                     |
| GET /transport/stops?q=                               | `{ stops:Stop[],updatedAt,stale }`; max 50 Unicode name/code matches                                                                                                                                                                                                                                                                                                                                 |
| GET /transport/departures?stopId=                     | `{ stop:Stop,departures:{route:string,mode:string,destination:string,scheduledAt:Timestamp,expectedAt:Timestamp,delaySeconds:number,realtime:boolean}[],updatedAt,stale }`; next 30 departures; predictions explicitly distinguished from timetable times                                                                                                                                            |
| GET /me/stops                                         | `{ stops:Stop[] }`                                                                                                                                                                                                                                                                                                                                                                                   |
| POST /me/stops                                        | `{ stopId:string }` → 201, empty body                                                                                                                                                                                                                                                                                                                                                                |
| DELETE /me/stops/:stopId                              | 204                                                                                                                                                                                                                                                                                                                                                                                                  |
| GET /calendar/today?date=YYYY-MM-DD                   | `{ date:Date,names:string[],holidays:Holiday[],nextHoliday:Holiday,daysUntilNextHoliday:number,updatedAt,stale }`; Tallinn today by default; Estonian public holidays, including movable Easter dates                                                                                                                                                                                                |
| GET /me/digest/today                                  | `{ date:Date,content:DigestContent,createdAt:Timestamp,updatedAt,stale }`; materialized once per local day, job at configured local hour, on-demand build if absent; unavailable providers listed explicitly                                                                                                                                                                                         |
| POST /me/history                                      | `{ articleId:string }` → 201, empty body; opt-out returns 204 without recording                                                                                                                                                                                                                                                                                                                      |
| GET /me/history                                       | `{ items:{ article:ArticleV2,openedAt:Timestamp }[],trackingEnabled:boolean }`; newest 100                                                                                                                                                                                                                                                                                                           |
| DELETE /me/history                                    | 204, clears only caller's history                                                                                                                                                                                                                                                                                                                                                                    |
| GET /me/recommendations                               | `{ items:ArticleV2[],updatedAt,stale }`; source/category affinities, excludes opened/saved articles; recent feed for users with no history                                                                                                                                                                                                                                                           |
| PUT /me/preferences                                   | existing partial shape plus optional `readingHistoryEnabled:boolean`, `digestEmailEnabled:boolean`; GET response includes both, defaults true/false respectively                                                                                                                                                                                                                                     |

Stories use TF-IDF/cosine across titles and summaries within 36 hours and include at least two distinct outlets. Story IDs are stable after creation. Trending compares distinct article mentions in the last 24 hours against the preceding seven complete days. Reading opt-out immediately clears stored reading records and disables future recording. Alerts notify at most once per alert and matching delivery date, with a uniqueness constraint. Push/email are off unless configured and explicitly opted into by a user. Portfolio buy prices are in their declared currency; cost and value use the same latest ECB FX basis, and never sum mixed currencies directly.

## Phase 2 operations

| Method and path                  | Exact JSON shape                                                                                                                                                                                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET /health (outside API prefix) | `{ status:'ok'\|'degraded',database:'ok'\|'error',upstreams:{name:string,status:'ok'\|'stale'\|'unknown',lastSuccessAt:Timestamp\|null}[],lastSuccessfulJobAt:Timestamp\|null }`; 503 only if database is unavailable; no credentials or error internals |
| GET /api/openapi.json            | generated OpenAPI 3.1 document, validation and responses from shared Zod definitions                                                                                                                                                                     |
| GET /api/docs                    | Swagger UI documentation (HTML exception to the JSON API rule)                                                                                                                                                                                           |
| GET /api/v1/admin/jobs?limit=50  | admin only: `{ jobs:{id,name,startedAt,finishedAt:Timestamp\|null,status:'running'\|'success'\|'failed',error:string\|null}[] }`; errors are sanitized; 403 ordinary users                                                                               |

New configuration: `ELECTRICITY_VAT_RATE` (0.24), `ADMIN_EMAILS` (comma-separated bootstrap admins), `DIGEST_HOUR` (7, Europe/Tallinn), `SMTP_HOST`, `SMTP_PORT` (587), `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_SECURE` (false), `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `API_RATE_LIMIT` (300/IP/15min), `USER_RATE_LIMIT` (600/user/15min). Existing variables below remain supported. Demo users and synthetic 30-day history are restricted to explicit `npm run db:seed:demo`/mock mode, which refuses production and uses the isolated demo/mock database. Reference-only `db:seed` stays safe for production. No email or push is sent merely by creating seed data.

## Verification/replacement log (v2)

Provider checks, historic electricity comparison, exact new environment variables, phase commits and all curl commands are recorded under `backend/verification/`, `backend/PR_NOTES.md`, and `backend/README.md` as implementation proceeds. Optional upstreams are exposed as unavailable when verification fails; they never receive fabricated live observations. This contract is updated before any endpoint shape adjustment discovered during implementation.

## Original v1 reference (v2 additions above take precedence)

Backend owns this file and `/backend`; frontend owns `/frontend`. Base URL: `/api/v1`. JSON errors: `{ "error": { "code": "...", "message": "..." } }` with the appropriate HTTP status. Dates are ISO 8601 strings. Timestamps include a UTC offset. Prices are numbers, never formatted strings.

## Shared types

```ts
type PanelId = "news" | "weather" | "electricity" | "markets" | "currency";
type City = { id: string; name: string; lat: number; lon: number };
type User = { id: string; email: string; displayName: string };
type Article = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  sourceName: string;
  topic: string | null;
  publishedAt: string;
  imageUrl: string | null;
  saved: boolean;
};
type Preferences = {
  city: City;
  sources: string[];
  topics: string[];
  watchlist: string[];
  layout: PanelId[];
  language: "et" | "en";
};
```

## Endpoints (original v1 shapes)

| Method / path                                        | Response                                                                                                                                                                                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| GET /dashboard                                       | `{ layout: PanelId[], city: City, sources: string[], watchlist: string[] }`                                                                                                                                                   |
| GET /news?source=&topic=&cursor=&limit=20            | `{ items: Article[], nextCursor: string                                                                                                                                                                                       | null, updatedAt: string, stale: boolean }` |
| GET /news/sources                                    | `{ sources: { id: string, name: string, language: 'et'                                                                                                                                                                        | 'en' }[] }`                                |
| GET /weather?city=tallinn                            | `{ city: City, current: { tempC, feelsLikeC, windMs, windDir, precipMm, code, description }, hourly: { time, tempC, precipProb, code }[], daily: { date, minC, maxC, precipMm, code, sunrise, sunset }[], updatedAt, stale }` |
| GET /cities                                          | `{ cities: City[] }`                                                                                                                                                                                                          |
| GET /electricity?day=today\|tomorrow                 | `{ area: 'ee', unit: 'EUR/MWh', resolutionMinutes: 15\|60, current: { price, from, to }\|null, prices: { from, to, price }[], cheapestWindow: { hours, from, to, avgPrice }\|null, available: boolean, updatedAt, stale }`    |
| GET /electricity/window?hours=3&day=today            | `{ from: string, to: string, avgPrice: number }`                                                                                                                                                                              |
| GET /markets?symbols=TAL1T,AAPL                      | `{ quotes: { symbol, name, exchange, price, currency, change, changePct, sparkline: number[] }[], updatedAt, stale }`                                                                                                         |
| GET /currency                                        | `{ base: 'EUR', rates: { code, rate, changePct }[], date, updatedAt, stale }`                                                                                                                                                 |
| GET /nameday?date=YYYY-MM-DD                         | `{ date: string, names: string[] }`                                                                                                                                                                                           |
| POST /auth/register { email, password, displayName } | 201 `{ user: User }`, sets session cookie                                                                                                                                                                                     |
| POST /auth/login { email, password }                 | 200 `{ user: User }`, rotates session cookie                                                                                                                                                                                  |
| POST /auth/logout                                    | 204, clears session cookie                                                                                                                                                                                                    |
| GET /auth/me                                         | `{ user: User }` or 401                                                                                                                                                                                                       |
| GET /me/preferences                                  | `Preferences` (requires login)                                                                                                                                                                                                |
| PUT /me/preferences                                  | Partial `Preferences` body, returns complete `Preferences` (requires login)                                                                                                                                                   |
| GET /me/saved                                        | `{ items: Article[] }` (requires login)                                                                                                                                                                                       |
| POST /me/saved { articleId }                         | 201, empty body (requires login, idempotent)                                                                                                                                                                                  |
| DELETE /me/saved/:articleId                          | 204 (requires login, idempotent)                                                                                                                                                                                              |

## Clarifications recorded before implementation

- The blanket metadata instruction conflicts with explicit response shapes. `updatedAt` and `stale` appear on the five upstream data responses: news, weather, electricity, markets, currency. Other endpoints retain the exact shapes above.
- `today`, `tomorrow`, omitted name-day date, and electricity day boundaries use `Europe/Tallinn`, including 23/25-hour daylight-saving days. The default cheapest window is three elapsed hours across consecutive slots; it may be earlier in the requested day. All electricity prices exclude VAT/network fees; divide EUR/MWh by 10 for euro cents/kWh. No rounding is used when selecting the cheapest window. Missing slots break a window. A window that cannot be formed returns 404 `WINDOW_UNAVAILABLE`.
- Tomorrow before publication returns `available:false`, empty prices and null current/window. An upstream failure with no cache returns 503 `UPSTREAM_UNAVAILABLE`; a failed refresh with cache returns `stale:true`. Cached fresh data is `stale:false`. News is stale if any selected source failed its last refresh; `updatedAt` is the oldest last successful refresh among selected sources. Empty filtered results are valid.
- News source and topic query values are single IDs; limit is 1–100. Opaque cursors encode `(publishedAt,id)`, ordered descending. Invalid cursors return 400. Source IDs: `err-en`, `err-et`, `postimees`, `delfi`, `bbc`. Topic IDs: `estonia`, `world`, `business`, `technology`, `sports`, `culture`, `science`, `health`. Unknown topic classifications are null. Empty preference arrays are allowed. Hidden panels are omitted from layout; duplicates are rejected.
- Weather returns the next 24 hourly entries from the current hour and seven calendar days. `description` uses the signed-in user's language (Estonian for guests); WMO codes stay language independent. City IDs use ASCII (`parnu`, `voru`, `kardla`, `polva`, `johvi`). A preference update sends `city` as the complete canonical City object; coordinates/name must match `/cities`.
- Markets accepts at most ten uppercase symbols and removes duplicates. Symbols without fresh or cached data are omitted, and the response is stale when any requested symbol failed. If none can be supplied, returns 503. Sparklines contain actual observed prices from persistent quote history (up to 24); a new symbol may have one observation. Global USD tickers use Finnhub or Alpha Vantage; Nasdaq Baltic quotes are delayed and EUR. The default watchlist is `TAL1T,LHV1T,CPA1T`, which are present in the verified share table. `EEG1T` is accepted as input but was absent from that table at verification time.
- Frankfurter currency `changePct` compares the returned reference date to the preceding available business-day reference, not the preceding calendar day. Currency order: USD, GBP, SEK, NOK, PLN.
- Global market metadata uses the provider's profile when available; a symbol remains its own display name and exchange is `Unknown` when metadata is unavailable. Provider deferrals count as failed refreshes for `stale`. Alpha Vantage daily-quota notices pause that provider until the next UTC day.
- Passwords: 10–72 UTF-8 bytes. Sessions use opaque random tokens, HMAC digests in the database, 30-day expiry by default, httpOnly/SameSite=Lax cookies, Secure in production. Send `credentials: 'include'`. Mutations with an Origin header require the configured Vite origin (CSRF protection). Registration also signs in. Errors never expose stack traces. Authentication attempts are rate limited.
- Mock mode is explicit, uses a separate SQLite database, and is rejected in production. The same routes, validation, authentication and persistence run; only upstream responses are fixtures. It never substitutes fixtures into a live backend.
- Prisma cannot choose a datasource provider from a URL directly. Backend database commands select SQLite/PostgreSQL from `DATABASE_URL`, generate the provider-specific schema/client, and use matching committed migrations. Application code and seed data are shared. Switching an existing database does not transfer its rows.

## Upstream verification

Direct HTTP probes are reproducible with `cd backend && npm run verify:upstreams`; the checked report is in `backend/verification/upstreams.json`. Checked 2026-11-29: Open-Meteo, Elering (15-minute data), Frankfurter, ERR English/Estonian, Postimees, BBC and Nasdaq Baltic returned HTTP 200. Finnhub returned the expected 401 without credentials; Alpha Vantage's IBM demo returned a real quote. Authenticated global ticker verification requires a supplied key.

Delfi's legacy `/misc/export/rss.php` returns 404. Its verified HTTP 200 replacement is `https://api.delfi.ee/content-api-feed-exporter/v1/xml?channel[]=077cde60-2055-11ec-9724-0242c0a88502`; the source ID remains `delfi`.

Primary references: [Open-Meteo](https://open-meteo.com/en/docs), [Elering](https://dashboard.elering.ee/api), [Frankfurter](https://frankfurter.dev/), [Nasdaq Baltic shares](https://nasdaqbaltic.com/statistics/en/shares), [Statistics Estonia name-day calendar](https://www.stat.ee/nimed/NIMEPAEVAD), [Prisma datasource reference](https://docs.prisma.io/docs/orm/reference/prisma-schema-reference).
