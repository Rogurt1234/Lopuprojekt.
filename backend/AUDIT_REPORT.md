# Backend audit and repairs — 29 November 2026

The real API is running at http://localhost:3001 with scheduled jobs enabled. The final audit passed **63/63 checks covering 61 HTTP operations** at 2026-11-29T21:00:26.159Z. The complete endpoint table is pasted below. No frontend files were changed.

## What was broken

1. **The server on port 3001 was the mock server.** Its isolated mock.db contained 65 fixture articles built from five repeated story templates, and a five-minute timer moved their timestamps forward. Mock jobs were deliberately disabled and its JobRun table was empty. The previously populated real database was not the database being served. This explains both repeated stories and the absence of fresh ingestion in the running app.
2. **Live-mode protection was incomplete.** No integration fallback that intentionally served fixtures in real mode was found. However, cached rows had no provenance, and an environment flag could start a fixture server outside the dedicated launcher. Live startup now rejects fixture markers, fixture article IDs/origins and fixture caches. Cache refresh can return cached real data with stale:true or a 503 error; it cannot return fixture-origin data in a real server. The explicit dev:mock launcher remains available and was checked separately on port 3002, then stopped.
3. **Feed freshness was invisible.** Fetch attempts, inserted article counts and per-feed errors were not persisted. A job could look successful after partial upstream failures, and a warm cache could prevent a scheduled run from actually checking the feed. FeedFetch now records every real attempt. Scheduled news refresh forces a fetch and records failures truthfully in JobRun. GET /admin/feeds exposes last success, last historical error, first insertions in 24 hours, upstream/storage dates and lag status. JobRun.trigger distinguishes cron from startup and manual runs.
4. **Concurrent SQLite article transactions caused intermittent writer timeouts.** Historical fetch errors exposed this during the audit. RSS fetches still run in parallel; their article transactions now queue on SQLite. PostgreSQL retains concurrent writes. A regression test ingests six concurrent feeds and verifies all 120 articles and zero failed attempts. Historical errors remain visible after recovery.
5. **Newest-first ranking amplified repeated and promotional coverage.** Clustering could join broad themes through chains of weak matches; multiple feeds from one outlet inflated coverage counts. Every cluster member must match through title/body similarity or shared event terms and names; ranking also suppresses paraphrases across fragmented clusters. Default top ranking collapses event copies and normalized/near-identical headlines, counts distinct outlets (ERR language feeds and BBC feeds each count once), uses outlet-count squared and a six-hour recency half-life, and demotes sponsored/press-release/evergreen items and old re-emissions. The top ten contain at most two per category/topic, the top twenty at most three per source, and no source appears more than twice consecutively. Existing publication dates never advance on re-emission. Explicitly selecting a category/topic waives its broad cap; event duplication remains suppressed.
6. **Personal exclusions and stable ranked pagination were missing.** GET/POST/DELETE /me/news-filters persist owner-scoped source/category/keyword rules and apply them to ranked/latest news and recommendations. Ranked cursors bind a persisted 30-minute snapshot, user and filters, keeping pages stable across ingestion and score changes. Latest retains descending publication/id cursors and now continues scanning when a whole 2,000-row keyword batch is hidden. Empty intermediate pages can have a nextCursor.
7. **Plain text contained HTML entities.** Sanitized RSS strings could still contain literal &amp; and quoted/numeric entity sequences. Entity decoding around HTML stripping now returns plain Unicode text and removes encoded script markup; RSS regressions cover both cases. Known-GUID re-emissions no longer produce a false storage-lag alarm after their original publication becomes an hour old. A parsed newer feed that fails its database write does raise the lag alarm.

The audit migration rebuilds SQLite's Article table. Tests caught that SQLite drops the table's full-text triggers during that rebuild; a follow-up migration restores the triggers and search index, including existing content. PostgreSQL and SQLite both pass the Unicode search regression. Changes to response shapes and routes were recorded in [CONTRACT.md](../CONTRACT.md); generated OpenAPI and curl examples match the runtime Zod registry.

## Before versus after

The [before table](verification/audit-before.md) was captured at 2026-11-29T20:28:09.879Z, **after replacing the mock process with a real server**, before the ranking/health repairs. It passed 58/58 HTTP/shape checks. Those checks established that HTTP success alone did not diagnose repeated news, fixture mode, feed health or cron execution; no failing baseline HTTP rows are invented here. The final run adds the requested admin/filter operations and a latest-sort probe.

At evidence capture (2026-11-29T21:00:23.490Z), /health reported mode=real, jobsEnabled=true, database=ok. Stored article provenance: real=539. Newest stored publication: 2026-11-29T20:53:16.000Z. The snapshot has no fixture-origin articles. The checked live top twenty had 0 repeated IDs, 0 repeated clusters, 0 repeated paraphrased event pairs and a maximum same-source run of 2; all category/topic/source caps passed. Ranking uses the newest 2,000 candidate articles and 36-hour similarity clusters. Lexical clustering remains heuristic, particularly across languages.

All 13 active RSS endpoints worked; none required removal or replacement. Older newest dates on weekend feeds matched their upstreams. **No parsed new articles were left unpersisted with the database more than an hour behind.** Successful processing of a known GUID with a newer feed date is a re-emission rather than a missing article. The table retains historical errors rather than erasing recovered failures. New/24h means first stored in the last 24 hours, which includes this live database's initial real import; it does not mean all those stories were published today. Legacy firstSeenAt values are backfilled from fetchedAt because earlier insertion timestamps were not recorded.

## Feed health

| Feed         | Last successful fetch (UTC) | New/24h | Newest stored publication | Newest upstream publication | Last historical error                                                                                                                                                                                                              | Lagging |
| ------------ | --------------------------- | ------: | ------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| aljazeera    | 2026-11-29T21:00:01.963Z    |      27 | 2026-11-29T20:17:47.000Z  | 2026-11-29T20:17:47.000Z    | —                                                                                                                                                                                                                                  | false   |
| ars          | 2026-11-29T21:00:00.811Z    |      20 | 2026-11-29T18:23:27.000Z  | 2026-11-29T18:23:27.000Z    | —                                                                                                                                                                                                                                  | false   |
| bbc          | 2026-11-29T21:00:00.273Z    |      25 | 2026-11-29T17:36:28.000Z  | 2026-11-29T17:36:28.000Z    | —                                                                                                                                                                                                                                  | false   |
| bbc-business | 2026-11-29T21:00:00.635Z    |      54 | 2026-11-29T14:37:52.000Z  | 2026-11-29T14:37:52.000Z    | Invalid `db.feedFetch.update()` invocation in C:\Users\radev\OneDrive\vsc projects\project\backend\src\services\news.ts:222:28 219 { timeout: 30000, maxWait: 30000 }, 220 ), 221 ); → 222 await db.feedFetch.update( Socket timeo | false   |
| delfi        | 2026-11-29T21:00:00.772Z    |      50 | 2026-11-29T19:39:40.000Z  | 2026-11-29T19:39:40.000Z    | —                                                                                                                                                                                                                                  | false   |
| dw           | 2026-11-29T21:00:01.710Z    |     146 | 2026-11-29T20:33:00.000Z  | 2026-11-29T20:33:00.000Z    | Invalid `db.feedFetch.update()` invocation in C:\Users\radev\OneDrive\vsc projects\project\backend\src\services\news.ts:222:28 219 { timeout: 30000, maxWait: 30000 }, 220 ), 221 ); → 222 await db.feedFetch.update( Socket timeo | false   |
| err-en       | 2026-11-29T21:00:01.157Z    |      50 | 2026-11-29T11:34:00.000Z  | 2026-11-29T11:34:00.000Z    | Invalid `db.feedFetch.update()` invocation in C:\Users\radev\OneDrive\vsc projects\project\backend\src\services\news.ts:222:28 219 { timeout: 30000, maxWait: 30000 }, 220 ), 221 ); → 222 await db.feedFetch.update( Socket timeo | false   |
| err-et       | 2026-11-29T21:00:01.918Z    |      50 | 2026-11-29T20:52:00.000Z  | 2026-11-29T20:52:00.000Z    | —                                                                                                                                                                                                                                  | false   |
| france24     | 2026-11-29T21:00:00.679Z    |      25 | 2026-11-29T20:50:13.000Z  | 2026-11-29T20:50:13.000Z    | —                                                                                                                                                                                                                                  | false   |
| guardian     | 2026-11-29T21:00:01.469Z    |      46 | 2026-11-29T20:53:16.000Z  | 2026-11-29T20:54:39.000Z    | —                                                                                                                                                                                                                                  | false   |
| npr          | 2026-11-29T21:00:00.918Z    |      10 | 2026-11-29T11:46:08.000Z  | 2026-11-29T11:46:08.000Z    | SQLite write timeout; subsequent fetch succeeded                                                                                                                                                                                   | false   |
| postimees    | 2026-11-29T21:00:00.862Z    |      25 | 2026-11-29T20:00:00.000Z  | 2026-11-29T20:00:00.000Z    | —                                                                                                                                                                                                                                  | false   |
| verge        | 2026-11-29T21:00:00.502Z    |      11 | 2026-11-29T20:30:00.000Z  | 2026-11-29T20:30:00.000Z    | Invalid `db.feedFetch.update()` invocation in C:\Users\radev\OneDrive\vsc projects\project\backend\src\services\news.ts:222:28 219 { timeout: 30000, maxWait: 30000 }, 220 ), 221 ); → 222 await db.feedFetch.update( Socket timeo | false   |

Raw feed URLs, error timestamps, ranking counts and runtime data: [audit-evidence.json](verification/audit-evidence.json).

## Actual cron execution

These are persisted JobRun rows with trigger=cron, not manual invocations. UTC 20:40 equals 22:40 in Tallinn on this date. Other job schedules remain hourly electricity, ten-minute afternoon tomorrow checks in Europe/Berlin, six-hour currency, five-minute markets and daily maintenance/digests. Startup runs are recorded separately. Only cron executions actually observed during this session are claimed below.

| Job     | Trigger | Started (UTC)            | Finished (UTC)           | Status  |
| ------- | ------- | ------------------------ | ------------------------ | ------- |
| markets | cron    | 2026-11-29T21:00:00.014Z | 2026-11-29T21:00:02.778Z | success |
| news    | cron    | 2026-11-29T21:00:00.014Z | 2026-11-29T21:00:02.252Z | success |
| markets | cron    | 2026-11-29T20:55:00.008Z | 2026-11-29T20:55:00.728Z | success |
| markets | cron    | 2026-11-29T20:50:00.017Z | 2026-11-29T20:50:04.008Z | success |
| news    | cron    | 2026-11-29T20:50:00.017Z | 2026-11-29T20:50:02.809Z | success |
| markets | cron    | 2026-11-29T20:45:00.014Z | 2026-11-29T20:45:02.333Z | success |
| markets | cron    | 2026-11-29T20:40:00.006Z | 2026-11-29T20:40:03.073Z | success |
| news    | cron    | 2026-11-29T20:40:00.006Z | 2026-11-29T20:40:02.873Z | success |
| markets | cron    | 2026-11-29T20:35:00.017Z | 2026-11-29T20:35:00.758Z | success |

## Final endpoint audit

Items is the size of the first repeated collection in the response, or — for a scalar/empty body. Newest is the newest timestamp carried by returned items or nested date-bearing data; forecasts/day-ahead prices can legitimately be in the future. — means the exact contract supplies no item timestamp or stale flag. HTTP 201/204 with an empty body validates the empty-body contract. Swagger HTML is checked for its expected content; JSON endpoints use Zod. The optional Web Push POST deliberately expects a schema-valid 503 PUSH_DISABLED because VAPID is unconfigured. This is a tested disabled state, not a claim that delivery works. SMTP remains unconfigured; the audit sent no messages. Every other row has its successful contract status in this run.

| Endpoint                                                 | HTTP | Items | Newest item timestamp         | Stale |  ms | Zod  | Result                                                                     |
| -------------------------------------------------------- | ---: | ----: | ----------------------------- | ----- | --: | ---- | -------------------------------------------------------------------------- |
| GET /health                                              |  200 |     — | —                             | —     | 223 | pass | pass · Real server; provenance checked in local database                   |
| GET /api/v1/dashboard                                    |  200 |    13 | —                             | —     |  14 | pass | pass                                                                       |
| GET /api/v1/news/sources                                 |  200 |    13 | —                             | —     |   8 | pass | pass                                                                       |
| GET /api/v1/cities                                       |  200 |    15 | —                             | —     |   7 | pass | pass                                                                       |
| GET /api/v1/news?limit=20                                |  200 |    20 | 2026-11-29T20:53:16.000Z      | false | 366 | pass | pass                                                                       |
| GET /api/v1/news?sort=latest&limit=20                    |  200 |    20 | 2026-11-29T20:53:16.000Z      | false |  10 | pass | pass                                                                       |
| GET /api/v1/weather?city=tallinn                         |  200 |    24 | 2026-12-05                    | false | 443 | pass | pass                                                                       |
| GET /api/v1/electricity?day=today                        |  200 |    96 | 2026-11-29T21:45:00.000Z      | false |  21 | pass | pass                                                                       |
| GET /api/v1/electricity?day=tomorrow                     |  200 |    96 | 2026-11-30T21:45:00.000Z      | false |  14 | pass | pass                                                                       |
| GET /api/v1/electricity/window?hours=3                   |  200 |     — | 2026-11-29T01:30:00.000Z      | —     |  17 | pass | pass                                                                       |
| GET /api/v1/markets?symbols=TAL1T,AAPL                   |  200 |     2 | —                             | false |  41 | pass | pass                                                                       |
| GET /api/v1/markets/search?q=apple                       |  200 |     1 | —                             | false |   6 | pass | pass                                                                       |
| GET /api/v1/markets/AAPL?range=1M                        |  200 |    22 | 2026-11-27T14:30:00.000Z      | false |  11 | pass | pass                                                                       |
| GET /api/v1/currency                                     |  200 |     5 | 2026-11-27                    | false |   5 | pass | pass                                                                       |
| GET /api/v1/nameday                                      |  200 |     2 | 2026-11-29                    | —     |   4 | pass | pass                                                                       |
| GET /api/v1/news/stories                                 |  200 |    10 | 2026-11-29T20:16:24.000Z      | false |  63 | pass | pass                                                                       |
| GET /api/v1/news/trending                                |  200 |    20 | —                             | false |  31 | pass | pass                                                                       |
| GET /api/v1/search?q=Eesti                               |  200 |    20 | 2026-11-29T19:50:00.000Z      | false |  15 | pass | pass                                                                       |
| GET /api/v1/electricity/appliances                       |  200 |     5 | —                             | false |   7 | pass | pass                                                                       |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90    |  200 |     — | 2026-11-29T15:00:00.000Z      | false |  35 | pass | pass                                                                       |
| GET /api/v1/electricity/stats?period=week                |  200 |     — | 2026-11-23T00:00:00.000+02:00 | false |  19 | pass | pass                                                                       |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100  |  200 |     — | 2026-11-27                    | false |   5 | pass | pass                                                                       |
| GET /api/v1/currency/history?code=USD&days=30            |  200 |    20 | 2026-11-27                    | false |   9 | pass | pass                                                                       |
| GET /api/v1/weather/compare?cities=tallinn,tartu         |  200 |     2 | 2026-11-30T11:00:00.000+02:00 | false | 143 | pass | pass                                                                       |
| GET /api/v1/transport/stops?q=Estonia                    |  200 |     6 | —                             | false |  20 | pass | pass                                                                       |
| GET /api/v1/transport/departures?stopId=1627             |  200 |    19 | —                             | false | 146 | pass | pass                                                                       |
| GET /api/v1/calendar/today                               |  200 |     2 | 2026-12-24                    | false | 128 | pass | pass                                                                       |
| GET /api/v1/push/key                                     |  200 |     — | —                             | —     |   3 | pass | pass                                                                       |
| POST /api/v1/auth/register                               |  201 |     — | —                             | —     | 345 | pass | pass                                                                       |
| POST /api/v1/auth/login                                  |  200 |     — | —                             | —     | 292 | pass | pass                                                                       |
| GET /api/v1/auth/me                                      |  200 |     — | —                             | —     |   4 | pass | pass                                                                       |
| GET /api/v1/me/preferences                               |  200 |    13 | —                             | —     |   8 | pass | pass                                                                       |
| PUT /api/v1/me/preferences                               |  200 |    13 | —                             | —     |  13 | pass | pass                                                                       |
| POST /api/v1/me/saved                                    |  201 |     — | —                             | —     |  14 | pass | pass                                                                       |
| GET /api/v1/me/saved                                     |  200 |     1 | 2026-11-29T20:53:16.000Z      | —     |   7 | pass | pass                                                                       |
| DELETE /api/v1/me/saved/cmx2bozsf001tigm8gcc1l9uw        |  204 |     — | —                             | —     |  10 | pass | pass                                                                       |
| POST /api/v1/me/alerts                                   |  201 |     — | 2026-11-29T21:00:25.730Z      | —     |  15 | pass | pass                                                                       |
| GET /api/v1/me/alerts                                    |  200 |     1 | 2026-11-29T21:00:25.730Z      | —     |   5 | pass | pass                                                                       |
| GET /api/v1/me/notifications                             |  200 |     1 | 2026-11-29T21:00:25.784Z      | —     |   6 | pass | pass                                                                       |
| PATCH /api/v1/me/notifications/cmx2bpik70001igk0tbxdrgxv |  200 |     — | 2026-11-29T21:00:25.784Z      | —     |  10 | pass | pass                                                                       |
| DELETE /api/v1/me/alerts/cmx2bpiiq0021igm8b14ddqe5       |  204 |     — | —                             | —     |   9 | pass | pass                                                                       |
| POST /api/v1/me/push-subscriptions                       |  503 |     — | —                             | —     |   6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none          |  204 |     — | —                             | —     |   4 | pass | pass                                                                       |
| POST /api/v1/me/portfolio                                |  201 |     — | —                             | —     |  11 | pass | pass                                                                       |
| GET /api/v1/me/portfolio                                 |  200 |     1 | —                             | false |  10 | pass | pass                                                                       |
| PUT /api/v1/me/portfolio/cmx2bpilh0023igm8i2u3eoaq       |  200 |     — | —                             | —     |  10 | pass | pass                                                                       |
| DELETE /api/v1/me/portfolio/cmx2bpilh0023igm8i2u3eoaq    |  204 |     — | —                             | —     |   8 | pass | pass                                                                       |
| POST /api/v1/me/stops                                    |  201 |     — | —                             | —     |  10 | pass | pass                                                                       |
| GET /api/v1/me/stops                                     |  200 |     1 | —                             | —     |   4 | pass | pass                                                                       |
| DELETE /api/v1/me/stops/1627                             |  204 |     — | —                             | —     |   7 | pass | pass                                                                       |
| GET /api/v1/me/digest/today                              |  200 |     — | 2026-12-05                    | false |  80 | pass | pass                                                                       |
| POST /api/v1/me/history                                  |  201 |     — | —                             | —     |  11 | pass | pass                                                                       |
| GET /api/v1/me/history                                   |  200 |     1 | 2026-11-29T21:00:25.972Z      | —     |   7 | pass | pass                                                                       |
| GET /api/v1/me/recommendations                           |  200 |    20 | 2026-11-29T20:08:28.000Z      | false |  23 | pass | pass                                                                       |
| DELETE /api/v1/me/history                                |  204 |     — | —                             | —     |   8 | pass | pass                                                                       |
| POST /api/v1/me/news-filters                             |  201 |     — | 2026-11-29T21:00:26.021Z      | —     |  14 | pass | pass                                                                       |
| GET /api/v1/me/news-filters                              |  200 |     1 | 2026-11-29T21:00:26.021Z      | —     |   7 | pass | pass                                                                       |
| DELETE /api/v1/me/news-filters/cmx2bpiqt0027igm8key9va91 |  204 |     — | —                             | —     |  10 | pass | pass                                                                       |
| GET /api/v1/admin/jobs                                   |  200 |    50 | 2026-11-29T21:00:00.014Z      | —     |  14 | pass | pass                                                                       |
| GET /api/v1/admin/feeds                                  |  200 |    13 | 2026-11-29T20:53:16.000Z      | false |  55 | pass | pass                                                                       |
| POST /api/v1/auth/logout                                 |  204 |     — | —                             | —     |   9 | pass | pass                                                                       |
| GET /api/openapi.json                                    |  200 |     — | —                             | —     |  18 | pass | pass                                                                       |
| GET /api/docs/                                           |  200 |     — | —                             | —     |   3 | pass | pass                                                                       |

## Validation and reproduction

116 deterministic tests passed on SQLite and 116 on PostgreSQL 17, with 1 explicitly opt-in live test skipped in each default suite. Both providers deployed all eight migrations. Service coverage: 96.34% lines, 94.85% statements, 97.62% functions, 84.17% branches (all thresholds 80%). Formatting, strict TypeScript (including audit scripts), build and generated documentation checks passed. The real HTTP audit separately exercised live providers; deterministic test fixtures were confined to isolated test databases.

Run from backend with the real server and the same environment/database:

```sh
npm run setup:real
npm run dev
# In another terminal:
npm run audit:api -- --label=after
npm run audit:evidence
npm run test:coverage
npm run lint
npm run build
```

The endpoint audit creates a random temporary account, promotes only that account in the local database to exercise admin endpoints, then deletes its own account data. It requires outbound SMTP/Web Push disabled and refuses a mock server. It does not return passwords or cookies in reports. Real accounts are stored in dev.db; demo credentials apply only to dev:mock. For subsequent manual admin requests, configure your own email in ADMIN_EMAILS. [API_EXAMPLES.md](API_EXAMPLES.md) contains a curl command for every operation, including all new audit routes. [README.md](README.md) documents real/mock startup and PostgreSQL switching. The frontend can opt into latest sorting or connect its “Näita vähem” controls using the written contract; no UI was implemented in this audit.
