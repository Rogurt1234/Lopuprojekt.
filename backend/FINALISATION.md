# Hommik backend finalisation

Accounts, transport, electricity, signals, index heatmaps, map aggregation and
the single-screen API are implemented. Contract/OpenAPI and exact mock fixtures
preceded endpoint changes; the generated client is synced. No frontend source
was edited. The ordered UI work is in [FRONTEND-TODO](../FRONTEND-TODO.md).

## Verification

The final backend source was frozen at 3336bc9aa66765bf03fd70fb45b7c43bc82f3ab4. SQLite/PostgreSQL use
separate immutable Prisma clients and isolated databases. Cache/header/catalogue
assertions and registered screen preferences were reconciled before this freeze. Superseded
failed/interrupted runs remain recorded; no failing tests were skipped.

| Check                   | Passed | Skipped | Failed |
| ----------------------- | -----: | ------: | -----: |
| Final SQLite            |  10459 |       2 |      0 |
| Final PostgreSQL        |  10454 |       7 |      0 |
| SDK                     |     65 |       0 |      0 |
| Device agent            |     86 |       0 |      0 |
| Forecast                |     19 |       0 |      0 |
| Development tooling     |     14 |       0 |      0 |
| Live Elering comparison |      1 |       0 |      0 |
| Real HTTP audit         |    438 |       0 |      0 |
| Mock HTTP audit         |    437 |       0 |      0 |

The seven real 503 responses exercise explicit push/email/calendar/narration
configuration or permission guards.
The full suites skip provider-specific cases and an opt-in live network check;
the historic Elering comparison is also run separately. The forecast suite has
one dependency deprecation warning. SDK drift/types/build,
backend types/build, contract coverage, localization of 252 error codes and a
UTF-8 scan of 646 files pass. Estonian and English each have 829 complete interface keys.

Full tables: [real audit](verification/audit-finalisation-part3-final.md),
[mock audit](verification/audit-mock-scenarios-1796462428665-baseline.md),
[qualification JSON](verification/finalisation-part3-qualified.json),
[companion checks](verification/finalisation-part3-ancillary.json).
Compressed complete logs: [SQLite](verification/finalisation-part3-full-sqlite-frozen.log.gz), [PostgreSQL](verification/finalisation-part3-full-postgresql-frozen.log.gz).
Earlier Part 1 full qualification passed 10,188 SQLite and 10,184 PostgreSQL tests;
see [its frozen report](verification/finalisation-part1-qualified.json).
Every active operation has a [curl example](API_EXAMPLES.md).

## What changed

- Verified a 1.284 GB SQLite backup with an independent restore before resetting
  personal data/pairings. Shared articles/prices/reference data were retained.
  The reusable reset script has a production confirmation guard. The original
  backup is at ../backups/pre-reset-2026-12-05T04-27-00-491Z/database.sqlite;
  [verification](verification/finalisation-pre-reset-backup.json).
- Added verified-email admin bootstrap, retained-role admin mode, aggregate
  statistics/audit before-and-after records, login/device gates and the public
  static intro. Added immediately saved questionnaire answers, consent-aware
  address lookup, previews/resume and optional saved loan settings. Removed
  guest sessions and unsupported interface locales.
- Retired ferry/road/prediction/compare paths with authenticated 410 responses.
  Retained airport statuses in et/en. Transport now includes nearby walks,
  filtered favourites, batch realtime departures, vehicles/shapes and Elron.
  The real national timetable has 931,216 departures, 18,299 stops, 27 train lines
  and 4,504 shapes. Missing FK indexes and a query deduplicating 931,216 rows in memory
  caused lock/search delays; indexed membership and warmed search fix them.
- Added electricity now-summary/month/unified planner, official-price fallback
  and opt-in publication notices. Added delayed Euribor/own-loan estimates,
  common-period macro history and EUR commodity history with source dates.
- Replaced the stale S&P reference via an attributed SPY holdings cross-check:
  503 prices/caps now enable the top 100 plus sector others. Tallinn has 18/18;
  EURO STOXX has 50 prices but partial caps. No fund positions or ADR proxies
  are used as issuer caps. Low-zoom map cells are count Points, and seeded UTF-8
  corruption was fixed at its source with an all-string scan.
- Added ten typed /screen sections, per-owner background snapshots and private
  screen.updated invalidations. Added negotiated compression, ETags, private
  caching, 60-second keep-alive and context-scoped serialized reads. Readiness
  reuses unchanged migration hashes while checking pending/changed files on
  every probe. Heatmap, news and electricity summaries are job-warmed.
- The test with 500 clients caught an SSE revocation race: connections added during
  a database check were closed despite never being queried. Cohort-scoped
  checks fix it; a paused-query regression also proves actual revocation.
  The persistent demo database's five missing migrations were applied.

## Performance

Loopback real-server measurements use 20 warmed samples per operation, with
normal authorization/provider policy and no request-limit override. Cold
requests are separate. All profiled warmed targets pass (150 ms; screen 200 ms).

| Endpoint                                                       | Cold/warmup ms | p50 ms | p95 ms |
| -------------------------------------------------------------- | -------------: | -----: | -----: |
| /api/v1/screen?layout=desktop                                  |             49 |      5 |     86 |
| /api/v1/electricity/now-summary                                |             13 |      4 |      6 |
| /api/v1/markets/heatmap?index=sp500                            |             22 |      5 |      6 |
| /api/v1/layers/weather-alerts                                  |            243 |     11 |     17 |
| /api/v1/admin/forecast                                         |           1159 |      5 |      8 |
| /api/v1/markets/heatmap?universe=baltic                        |           1202 |      3 |      3 |
| /api/v1/layers/disasters                                       |             79 |      2 |      3 |
| /api/v1/devices/:id/feed                                       |           1107 |     61 |     77 |
| /api/v1/dashboard                                              |            771 |      4 |      5 |
| /api/v1/markets/heatmap?universe=us                            |           1370 |      3 |      3 |
| /api/v1/admin/data-quality                                     |            574 |      4 |      5 |
| /api/openapi.json                                              |            181 |    113 |    131 |
| /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 |             20 |     10 |     12 |

[Profile evidence](verification/finalisation-performance-final.json).

The repeatable load test with 500 users uses a consistent SQLite clone of real cached data,
500 distinct actual cookie sessions, no fixtures and blocked provider sockets.
All 500 screens had ten populated sections before measurement. Only the screen
refresh/SSE jobs run; isolated IP/user limits are raised for one generator IP.
It leaves the real database and its rate limits unchanged.

| Load                         | Requests | p50 ms | p95 ms | p99 ms | Errors |
| ---------------------------- | -------: | -----: | -----: | -----: | -----: |
| 500 users polling every 30 s |     1000 |     14 |     62 |     82 |      0 |
| 500 simultaneous requests    |      500 |   1475 |   1797 |   1799 |      0 |

All 500 SSE connections stayed open, with 1,000 heartbeats and zero unexpected
disconnects. The burst reached 272 requests/s and misses the 200 ms target; steady
polling meets it. RSS was 1.58 GB and CPU 135% of one core on the i7 Windows host.
The offline run exercises cached snapshot delivery and stream stability, not
live-provider throughput. [Full load conditions](verification/finalisation-screen-load.json).

## Running state and limits

The real API on port 3001, explicit demo on port 3102 and frontend proxy on
localhost:5173 are ready with the expected real/mock modes. Unauthenticated
weather returns 401 AUTH_REQUIRED; the public intro returns 200. There are zero
users, sessions and pairings after audit cleanup; three physical devices remain
unpaired. Current news/heatmap/summary/screen/search/transit jobs
record successful completion. [Runtime proof](verification/finalisation-runtime-final.json).

EURO STOXX caps remain explicitly partial. Email/push/calendar credentials,
narration permission and any commercial redistribution rights remain operator
configuration; no real outbound message or hardware action was performed.
An unavailable/unqualified forecast keeps official day-ahead prices with
forecastAvailable:false. No forecast accuracy or provider rights are invented.

Automatic approval review rejected deletion of the interrupted 1.63 GB test copy
at backend/.test-screen-load-OIK9sX (stated reason: blocked by policy). It is
ignored and is not the real database. Later load copies were cleaned normally.
