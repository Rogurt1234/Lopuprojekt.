# Hommik backend

Node.js 20.19+ (or 22.12+), TypeScript, Express 5, Prisma 6, Zod, node-cron. This directory contains no frontend code. The shared API is documented in [CONTRACT.md](../CONTRACT.md).

## Start with fixtures

```sh
cd backend
npm ci
npm run dev:mock
```

Open `http://localhost:3001/api/v1/dashboard`. Mock mode automatically generates the SQLite client, applies migrations to **mock.db**, seeds reference tables and loads realistic fixtures. It needs no API keys or `.env`. Register through the normal endpoint to test sessions, preferences and saved articles. Fixtures refresh every five minutes; user data persists across restarts. Demo articles are explicitly marked as development examples and link to example.com. Mock mode disables outgoing HTTP and refuses to run in production.

On Windows PowerShell, use `npm.cmd` if the system execution policy blocks `npm.ps1`, and use `curl.exe` for the commands below.

## Start with live data

```sh
cd backend
npm ci
cp .env.example .env
# Set SESSION_SECRET to a private random value before using real accounts.
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

PowerShell: replace `cp .env.example .env` with `Copy-Item .env.example .env`. Generate a secret with:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

SQLite file paths are resolved from the backend working directory, so `file:./dev.db` creates `backend/dev.db`. The seed is idempotent and contains 15 Estonian cities, five active news feeds, and 366 name-day rows including February 29. Name-day facts were imported from [Statistics Estonia](https://www.stat.ee/nimed/NIMEPAEVAD) on 2026-11-29; that calendar credits Piret Mäeniit, _Eesti Nimed_ (2011). No articles, prices, weather or quotes are seeded into the live database.

News and electricity refresh on demand and in background jobs. Open-Meteo, Frankfurter, Elering, RSS and Nasdaq Baltic work without keys. Set **FINNHUB_KEY** or **ALPHAVANTAGE_KEY** for global USD stock quotes. Finnhub takes precedence when both are set. Never put keys in frontend variables.

## Environment

All supported environment variables are listed in [.env.example](.env.example).

| Variable               | Default / meaning                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| DATABASE_URL           | `file:./dev.db`; alternatively `postgresql://user:password@host:5432/hommik?schema=public`       |
| SESSION_SECRET         | Required, at least 32 characters; production rejects the example value                           |
| FINNHUB_KEY            | Optional Finnhub token; sent as a header                                                         |
| ALPHAVANTAGE_KEY       | Optional Alpha Vantage token; used when Finnhub is unset                                         |
| PORT                   | `3001`                                                                                           |
| HOST                   | `127.0.0.1`; use `0.0.0.0` in a container                                                        |
| VITE_ORIGIN            | `http://localhost:5173`; one allowed credentialed browser origin                                 |
| NODE_ENV               | `development`, `test`, or `production`; production enables Secure cookies                        |
| MOCK_MODE              | `false`; use the dedicated `dev:mock` command to isolate fixtures                                |
| JOBS_ENABLED           | `true`; turn off when running a separate job process                                             |
| LOG_LEVEL              | `info`; Pino structured logs, `silent` supported for tests                                       |
| HTTP_TIMEOUT_MS        | `10000`; per-attempt upstream timeout                                                            |
| HTTP_RETRIES           | `2`; exponential backoff, network/429/5xx errors only                                            |
| MARKET_MIN_INTERVAL_MS | `12000`; conservative global-provider request spacing; deferred symbols use cache or are omitted |
| SESSION_DAYS           | `30`; session and cookie lifetime                                                                |
| TRUST_PROXY_HOPS       | `0`; set to the actual trusted reverse-proxy hop count                                           |

The frontend should call `/api/v1` through its dev proxy or use `http://localhost:3001/api/v1` with `credentials: 'include'`. Use the same hostname (`localhost`) for both halves. An Origin header on a mutation must match VITE_ORIGIN. Serve the production API and frontend on the same site with HTTPS. Login and registration are each limited to 20 attempts per IP per 15 minutes; the built-in limiter is process-local.

## Database and PostgreSQL

Prisma requires a static datasource provider, and SQL migration files differ between SQLite and PostgreSQL. The database scripts select both from DATABASE_URL automatically. Preferences and name lists use JSON arrays, which both databases support. All runtime queries and the seed are shared.

To use PostgreSQL, create an empty UTF-8 database, change only DATABASE_URL in `.env`, and run:

```sh
npm run db:generate
npm run db:migrate
npm run db:seed
npm run build
npm start
```

There are no source edits or manual provider substitutions. Rebuild after changing database providers, because Prisma generates a client for one provider at a time. Existing SQLite rows are not transferred automatically. Run the wrapper scripts instead of raw Prisma migration commands: they write an ignored active schema into `prisma/.generated` and select the committed migrations in `prisma/migrations/sqlite` or `prisma/migrations/postgresql`.

To add schema changes, update `prisma/schema.prisma`, generate/review a migration for **both** providers against disposable databases, then commit both SQL migrations. The current schema uses no provider-specific columns or raw application SQL.

## Caches and jobs

| Dataset     | Refresh                                                                      | Failure behavior                                                        |
| ----------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| RSS         | Every 10 minutes and on demand                                               | Independent feed failures; stored articles remain available             |
| Electricity | Hourly at minute 5; tomorrow also every 10 minutes 14:00–16:59 Europe/Berlin | Stored quarter-hour/hour slots and the original successful refresh time |
| Weather     | 15 minutes per city, on demand                                               | Cached forecast, `stale:true`                                           |
| Currency    | Six hours and on demand                                                      | Cached reference and previous-business-day comparison                   |
| Markets     | Five minutes per symbol; active watchlists warmed by jobs                    | Persistent cache and observed sparkline history; omit uncached failures |

The scheduler runs inside `dev`/`start` unless disabled. Run all jobs once with `npm run jobs`; use `JOBS_ENABLED=false` on API replicas when another process owns scheduling. Each process coalesces concurrent refreshes and prevents overlapping runs of the same scheduled task. Failed refreshes have a short cooldown. Multiple independent replicas need a shared scheduler/limiter before scaling beyond this MVP.

Electricity uses real elapsed hours and Tallinn calendar boundaries across daylight-saving changes. A sliding window considers only consecutive complete slots, includes negative prices, and chooses the earliest equal-price window. The default is three hours. VAT and distribution charges are excluded. Convert EUR/MWh to euro cents/kWh by dividing by ten.

Market sparklines contain up to 24 actual cached observations; they are not synthetic intraday candles. A first quote can have one point. Nasdaq Baltic is a delayed public HTML table: a format change causes a cached fallback, never invented prices. Global-provider limits can produce partial quote lists; later jobs warm the remaining symbols. Alpha Vantage returns a symbol as its display name and `Unknown` exchange when it supplies no metadata. Finnhub profiles enrich these fields when available. Missing provider keys yield a 503 only when no requested quote can be supplied. Currency rates are ECB reference rates rather than executable quotes.

## Verification

```sh
npm test
npm run typecheck
npm run build
npm audit
npm run verify:upstreams
```

`npm test` creates an isolated SQLite database, deploys the committed migration, runs Vitest/Supertest, disconnects and removes that database, then restores the client selected by the current `.env`. Tests cover all routes, session expiry, CSRF/CORS, per-user data, validation, auth limits, pagination, stale/partial/empty responses, RSS deduplication, provider mapping, and electricity windows including missing slots and DST. Tests never call external services. Avoid running tests while a Windows server process holds the generated Prisma engine DLL open.

The upstream probe writes [verification/upstreams.json](verification/upstreams.json). It checks the actual public endpoints with timeouts and retries. Finnhub's unauthenticated 401 establishes reachability, not entitlement to market data; Alpha Vantage's IBM demo establishes the quote shape. Authenticated global tickers must be verified with your own key. The old Delfi feed returned 404 and was replaced with the working publisher-hosted feed recorded in CONTRACT.md.

The package overrides patch vulnerable Prisma CLI transitive dependencies while retaining Prisma 6's compatible SQLite/PostgreSQL API. Keep `package-lock.json` and use `npm ci` for reproducible installation.

Verified on 2026-11-29 with Node 24: migrations, seed, all public live-data routes and all 57 integration/unit tests passed against SQLite and a temporary UTF-8 PostgreSQL 17 instance. PostgreSQL was started only for verification; local development defaults to SQLite. See [verification/checks.json](verification/checks.json).

## Every endpoint with curl

The following commands are for Bash; on PowerShell use `curl.exe` and put JSON bodies in a file passed via `--data-binary @body.json` if native argument quoting interferes. Auth examples reuse `cookies.txt`. A frontend can copy a real article ID from `/news` before testing saved articles.

```sh
# Dashboard and data (all paths are under /api/v1)
curl 'http://localhost:3001/api/v1/dashboard'
curl 'http://localhost:3001/api/v1/news?source=err-et&topic=business&limit=20'
curl 'http://localhost:3001/api/v1/news/sources'
curl 'http://localhost:3001/api/v1/weather?city=tallinn'
curl 'http://localhost:3001/api/v1/cities'
curl 'http://localhost:3001/api/v1/electricity?day=today'
curl 'http://localhost:3001/api/v1/electricity?day=tomorrow'
curl 'http://localhost:3001/api/v1/electricity/window?hours=3&day=today'
curl 'http://localhost:3001/api/v1/markets?symbols=TAL1T,LHV1T,AAPL'
curl 'http://localhost:3001/api/v1/currency'
curl 'http://localhost:3001/api/v1/nameday?date=2026-11-29'

# Register (also signs in), log in, inspect session
curl -i -c cookies.txt -H 'Content-Type: application/json' \
  -d '{"email":"mari@example.com","password":"a-private-password-123","displayName":"Mari"}' \
  'http://localhost:3001/api/v1/auth/register'
curl -i -b cookies.txt -c cookies.txt -H 'Content-Type: application/json' \
  -d '{"email":"mari@example.com","password":"a-private-password-123"}' \
  'http://localhost:3001/api/v1/auth/login'
curl -b cookies.txt 'http://localhost:3001/api/v1/auth/me'

# Preferences; partial updates are allowed
curl -b cookies.txt 'http://localhost:3001/api/v1/me/preferences'
curl -X PUT -b cookies.txt -H 'Content-Type: application/json' \
  -d '{"language":"en","sources":["err-en","bbc"],"topics":["world"],"watchlist":["TAL1T","AAPL"],"layout":["electricity","weather","news"]}' \
  'http://localhost:3001/api/v1/me/preferences'

# Replace ARTICLE_ID with an id from GET /news
curl -b cookies.txt 'http://localhost:3001/api/v1/me/saved'
curl -i -b cookies.txt -H 'Content-Type: application/json' \
  -d '{"articleId":"ARTICLE_ID"}' 'http://localhost:3001/api/v1/me/saved'
curl -i -X DELETE -b cookies.txt 'http://localhost:3001/api/v1/me/saved/ARTICLE_ID'

# Log out last
curl -i -X POST -b cookies.txt -c cookies.txt 'http://localhost:3001/api/v1/auth/logout'
```

News pagination: take `nextCursor` from the first response, then request `/news?limit=20&cursor=VALUE` with the same filters. Weather descriptions follow the signed-in user's language; guests get Estonian. Complete city objects for preference updates come from `/cities`.
