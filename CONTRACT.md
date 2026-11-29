# Hommik API contract v3

## v3: globe events, traceable briefings, streaming and richer markets

Written before implementation. The HTTP base remains `/api/v1`; v3 describes the contract revision, not a new URL prefix. All JSON errors retain `{error:{code,message}}`. All new JSON data responses include `updatedAt:Timestamp,stale:boolean`. Missing provider observations are null/empty, never simulated in real mode. Fixtures are available only through `npm run dev:mock` and isolated tests. Existing routes below remain supported.

### Shared v3 types and article change

Every Article returned anywhere now also contains `countries:{iso2:string,confidence:number}[]` (uppercase ISO 3166-1 alpha-2, confidence 0–1, descending confidence) and `location:{name:string,lat:number,lon:number}|null`. Confidence is a deterministic matching score, not a calibrated probability. No positive match means `countries:[],location:null`. Title matches outweigh summary matches. Country/capital/city names, English demonyms and curated Estonian demonyms/inflections are matched at word boundaries, with explicit disambiguation for names such as Georgia, Jordan, Chad, Turkey, Congo, Korea and city-name collisions. The seeded gazetteer contains all ISO countries/territories, country centroids, capitals, English/Estonian country names and aliases, and at least the 500 largest populated cities plus capitals and Estonian locations. Reference-data sources and licenses are recorded in backend documentation.

`Event = {id:string,title:string,category:string,importance:number,isBreaking:boolean,location:{name,lat,lon},countries:{iso2,confidence}[],startedAt:Timestamp,updatedAt:Timestamp,outletCount:number,articles:Article[]}`. An event is a geolocated story cluster with at least two independent outlets. Category may use the existing category vocabulary plus `conflict|disaster|elections|lifestyle`. Importance is an integer 0–100 from independent-outlet coverage, new outlets in the last two hours, outlet home-country diversity and category weight. Multiple feeds/languages of the same outlet count once. Breaking requires both the configured importance threshold and configured minimum number of newly observed outlets in sixty minutes. Growth uses persisted first observation of each outlet in that cluster, not later feed refreshes or rewritten publication timestamps. Startup backfill does not pretend historic coverage just arrived.

### Globe and briefing endpoints

- `GET /events?since=Timestamp&minImportance=0&limit=100` → `{events:Event[],updatedAt,stale}`. `since` filters event updates (inclusive); default last 24 hours. `minImportance` is 0–100; limit 1–200. Sorted by importance descending, then updatedAt/id descending. Events without a reliable primary location are omitted.
- `GET /events/:id/briefing?language=et|en` → `{eventId:string,language:'et'|'en',mode:'extractive',steps:BriefingStep[],updatedAt,stale}`. Default language comes from preferences or Estonian. `BriefingStep={kind:'where'|'what'|'sources'|'context'|'timeline',text:string,focus?:{lat,lon,zoom},articleIds:string[],sentences:{text:string,articleIds:string[]}[]}`. Every step and every sentence has at least one existing source article ID. `text` is the joined sentence text. Factual content is quoted/extracted from RSS title/summary; Estonian/English connective labels do not translate or invent reported facts. A where step names the matched location; what extracts the lead; sources quotes differing outlet headlines; timeline lists their original publication times; context cites up to three earlier geolocated events in the same country within 30 days. Absent earlier coverage is omitted. 404 `EVENT_NOT_FOUND` for unknown/unlocated events. No LLM rewriting is enabled; the optional LLM feature is deliberately not required for this implementation, and no key is needed.

### Server-Sent Events

- `GET /stream?symbols=AAPL,TAL1T` → `200 Content-Type:text/event-stream`, never a JSON array. Symbols are optional (defaults to the dashboard watchlist), unique, maximum 20, validated against active instruments. Cookies/CORS match ordinary endpoints. Each connection starts with a `: connected` comment and sends `: heartbeat` every 25 seconds. Event frames have monotonic decimal `id`, `event` and one JSON `data` value. `retry:3000` advises browser reconnection.
- `Last-Event-ID` (or `lastEventId` query for clients without header support) resumes all retained matching messages after that ID, in order, without duplicates; persisted replay survives process restarts. A future/unknown/expired ID returns 409 `STREAM_CURSOR_EXPIRED` before opening the stream. An ID of `0` replays retained history from the beginning. Retention is at least 24 hours; slow clients are disconnected instead of receiving unbounded buffers. Per-connection symbol filtering applies to replay and live price ticks. No events are published merely because a client requests a cached snapshot.
- `event.breaking` / `event.updated` data → `{event:Event,updatedAt:Timestamp,stale:false}`; breaking is emitted on transition into breaking, otherwise materially changed events produce updated. Existing backfill is silent.
- `price.tick` data → `{symbol:string,price:number,currency:string,time:Timestamp,live:boolean,provider:string,updatedAt:Timestamp,stale:boolean}`. Provider WebSocket trades use `live:true`; REST polling uses `live:false`. At most one persisted/broadcast tick per second per symbol across provider/poll input. Unsupported/non-US instruments and unavailable WebSocket connections are polled. No fabricated ticks during an upstream outage; real cached poll results may be emitted with `stale:true` only when their observed timestamp changes. REST v2 quote DTOs remain snapshots; the live flag belongs to the stream tick.
- `electricity.published` data → `{area:'ee',date:Date,resolutionMinutes:15|60,slotCount:number,updatedAt:Timestamp,stale:false}` after a real nonempty day is first stored or its prices change. Cached reads do not publish again.

### Rich market endpoints

`MarketRange='1D'|'5D'|'1M'|'6M'|'1Y'|'5Y'`; `Candle={time:Timestamp,open:number,high:number,low:number,close:number,volume:number|null}`. Times identify UTC bar starts; OHLC is ordered and volume is summed only when supplied. Missing bars/volume are not filled. Stored provider candles are distinct from legacy backend-observed quote buckets. History responses disclose provider; adjusted/total-return prices are not silently substituted for OHLC. Unknown active symbols return 404 `INSTRUMENT_NOT_FOUND`.

- `GET /markets/:symbol/candles?range=1M&interval=1d` → `{symbol,currency,range:MarketRange,interval:'1m'|'5m'|'15m'|'30m'|'1h'|'1d'|'1wk'|'1mo',candles:Candle[],provider:string,updatedAt,stale}`. Range defaults 1M. Default intervals: 1D=5m, 5D=15m, all longer ranges=1d. 1D/5D permit intraday or daily bars; 1M permits 5m or coarser; 6M/1Y/5Y permit daily/weekly/monthly only. Invalid combinations return 400. Results are stored, cached (intraday one minute, longer six hours), deduplicated by symbol/interval/time, and served stale from real storage after provider failure; no available real bars yields 503. Baltic history uses available provider bars and may be unavailable rather than manufactured.
- `GET /markets/heatmap?universe=baltic|us|eu` → `{universe,sectors:{sector:string,symbols:{symbol,name,currency,price:number|null,changePct:number|null,marketCap:number|null}[]}[],updatedAt,stale}`. Default baltic. Universes are the backend's documented curated stock universes (not a claim of exchange-wide completeness). Market cap is in each symbol's trading currency. Unknown capitalization stays null, so the frontend can explicitly omit it from a cap-weighted treemap. Sector is sourced from the issuer/provider/reference catalog, otherwise `Unknown`.
- `GET /markets/movers?universe=baltic|us|eu&limit=10` → `{universe,gainers:Mover[],losers:Mover[],mostActive:Mover[],updatedAt,stale}`; default us, limit 1–20. `Mover={symbol,name,currency,price,changePct,volume:number|null}`. Gainers/losers contain only positive/negative changes; mostActive requires observed volume. Comparisons are within the selected curated universe. No invented activity numbers.
- `GET /markets/:symbol/news?limit=20` → `{symbol,items:Article[],updatedAt,stale}`, limit 1–100. Matches ticker/company aliases at word boundaries, rejects ambiguous bare short tickers unless ticker notation or financial context is present, and uses the stored news corpus. Unknown issuer coverage is an empty list. User saved flags and news exclusions still apply.
- `GET /markets/:symbol/profile` → `{symbol,name,exchange,currency,sector:string|null,marketCap:number|null,fiftyTwoWeekLow:number|null,fiftyTwoWeekHigh:number|null,peRatio:number|null,dividendYield:number|null,provider:string,updatedAt,stale}`. Yield is a fraction (0.02 = 2%). Quote metadata and keyed issuer-profile/metrics APIs are used where available; unavailable fundamentals remain null, not zero or estimates. Profiles cache six hours and retain real stale fallback.
- `GET /markets/compare?symbols=AAPL,MSFT&range=1M` → `{range:MarketRange,series:{symbol,currency,baselineTime:Timestamp|null,points:{time:Timestamp,changePct:number}[],error:string|null}[],updatedAt,stale}`. Two to ten distinct validated symbols. Each series starts at its own first actual close in the requested range; percentage performance is in the listing currency, not FX adjusted. Trading calendars are not interpolated. A failed symbol has no points and an explicit error; all failed symbols return 503.
- `GET /markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02` → `{symbol,amountEur:number,requestedDate:Date,purchaseDate:Date,valuationDate:Date,currency:string,shares:number,purchasePrice:number,currentPrice:number,initialFxRate:number,currentFxRate:number,priceValueEur:number,dividendsEur:number|null,dividendsIncluded:boolean,finalValueEur:number,gainEur:number,returnPct:number,dividendMethod:'cash-no-reinvestment'|'unavailable',updatedAt,stale}`. Amount is EUR, positive and ≤1e9; dates from 1970 through today. Uses first available trading close on/after the date (maximum seven-day gap), latest actual close, fractional shares, and ECB rates at purchase/valuation dates. Historical prices are split adjusted when the provider supplies split events; split conversions are disclosed in docs and prices/dividends adjusted consistently. Cash dividends are added without reinvestment only when the upstream supplies dividend events; missing dividend data is null/false, never assumed zero. No fees/tax. Invalid/future dates return 400; no supported trading history/FX returns 422 `HISTORY_UNAVAILABLE`/`FX_UNAVAILABLE` rather than using today's FX for the past. A provider outage without cache returns 503.

### Providers and operational configuration

History uses verified free Yahoo chart endpoints with provider metadata, explicit stored fallback and upstream timeouts/retries. A stored `1D` candle fallback selects the latest observed UTC session day, so weekends/holidays do not discard the last session when the API cache has been evicted. Finnhub company profile/basic-financial metrics and US trade WebSocket are enabled only with `FINNHUB_KEY`; no key means real REST polling. Endpoint availability/plan restrictions are verified and recorded; unavailable fundamentals are null. The verified Frankfurter/ECB date endpoint supplies historical FX. Country/city reference data is downloaded during a reproducible import step and committed for offline seed, never fetched on every startup. No new endpoint depends on an LLM.

New environment settings (also in backend/.env.example): `EVENT_BREAKING_THRESHOLD=70`, `EVENT_BREAKING_MIN_OUTLETS=3`, `STREAM_POLL_SECONDS=60`, `STREAM_RETENTION_HOURS=24`, `STREAM_MAX_CLIENTS=100`, `FINNHUB_WS_ENABLED=true` (effective only with a key), and `FINNHUB_WS_MAX_SYMBOLS=20`. One API/scheduler process owns live provider subscriptions and durable stream publication; use a shared pub/sub transport before running multiple streaming API replicas. Each WebSocket is timeout/heartbeat monitored and reconnects with exponential backoff; no connection is attempted with an empty key. Provider keys never appear in stream data or logs.

Verified provider details: Yahoo chart and saved-screen endpoints work without a key; Yahoo quoteSummary returns 401 and is not used. Nasdaq's public stock screener/issuer-summary endpoints supply available fundamentals, and Nasdaq Baltic `/statistics/en/capitalization` and `/statistics/en/shares` supply EUR capitalizations, sectors and daily quotes. Market cap for a secondary US listing is converted from USD to the requested listing currency with ECB FX; listing-specific 52-week ranges still come from that listing's chart. Baltic daily fallback ticks use the exchange's published session date at UTC midnight, not a fabricated trade time. What-if uses the provider's already split-adjusted OHLC/dividend units (verified around AAPL's 2020 split); it never applies a split twice. `shares` are equivalent split-adjusted units at valuation, and quoted purchase prices use that same basis. Stream defaults select at most the first 20 dashboard watchlist symbols.

Mock mode seeds geolocated clusters, observed growth and a mix of breaking/nonbreaking events, bilingual traceable briefings, candles/profiles/dividends/FX for all catalog symbols, all universes, comparisons and what-if examples, plus deterministic durable stream frames for reconnect tests. It makes no upstream HTTP/WebSocket calls. The real-server audit covers every new JSON route and bounded SSE connect/replay checks against the running server; stream connections are cancelled after verification.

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
