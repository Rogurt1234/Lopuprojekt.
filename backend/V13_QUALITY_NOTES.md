# Phase1.3 — source data quality

Implemented observed source metrics, a durable administrative incident inbox and conservative weather/price rejection before cache/history replacement. The v13 contract and all three exact JSON mock responses were committed first in86c01f9. Migration32 was applied without resetting the real SQLite database and exercised on PostgreSQL. All existing response shapes and export version12/49 groups remain valid.

RSS metrics count new stored articles and distinguish within-response duplication from normal scheduled re-fetches. Seven-day baselines include zero hours after observation began and require sufficient history. Unknown historical parse/duplicate outcomes remain null. Weather, currency, market and transport cache refreshes and map provider calls add source-level observations; cache hits do not add them. Missing provider history is unobserved, and intentional source/configuration blocks are paused. Scheduled absence checks do not apply to static/on-demand data or business-day currency.

The15-minute monitored job reconstructs old RSS ingestion counts idempotently, opens/updates/resolves incidents and prunes telemetry. An acknowledgement is idempotent and audit-logged without resolving an ongoing condition. Reopening clears the former acknowledgement. Source telemetry stores no response bodies, subject identifiers or private cache keys. It retains samples14days and resolved incidents90days. No external notifications or source credibility judgments are involved.

Plausibility checks preserve negative prices and large valid spikes. Impossible prices, impossible weather, mismatched weather arrays and inverted daily ranges are rejected before writes. The last real observation survives as stale data; a missing real cache produces the established upstream503. A failure to write monitoring data cannot turn a successful provider result into an application failure.

| Check                                          | Result                                        |
| ---------------------------------------------- | --------------------------------------------- |
| SQLite targeted regression                     | 186 passed,13 files                           |
| PostgreSQL migration/regression                | 88 passed,5 overlapping files                 |
| TypeScript, build, formatting                  | Passed                                        |
| Localization                                   | 210 backend error codes covered               |
| OpenAPI/curl generation                        | 273 documented operations                     |
| Real audit before timestamp-column improvement | 332/332 rows passed;0 HTTP500/schema failures |

The SQLite selection covers all new endpoint success/error/authorization paths, fixture exclusion, acknowledgement/recovery/reopening, retention, historical backfill, cache hit accounting, monitoring failure, real-cache preservation, implausible weather/prices, ranking/RSS, provider/layer endpoints, availability deadlines, flags, per-viewer SSE and OpenAPI. PostgreSQL cases overlap SQLite and are not an additional distinct test count. New runtime code does not execute physical commands; no mail, push, fleet messages or relay commands were sent.

The first live snapshot had6565 real observations and59 sources. After scheduled refreshes the captured snapshot had6589 observations:36 observed OK,13 unobserved,4 paused and6 silence warnings. The actual02:45 Tallinn cron run succeeded in about0.4s; earlier successful startup checks are also retained in [v13-real-state.json](verification/v13-real-state.json). Warnings concern allafrica, delfi-ru, dw, err-en, err-ru and postimees-ru having no new stored article for3h. They do not prove a dead feed; overnight publication patterns need review. No feed was removed automatically.

The final qualified run passed332/332 across273 operations, with no HTTP500/schema failures: [complete table](verification/audit-phase1-quality-qualified.md), [JSON](verification/audit-phase1-quality-qualified.json). The earlier [complete table](verification/audit-phase1-quality-final.md) is preserved. The final rerun recognizes nested `latestItemAt` timestamps; runtime source remained unchanged. Five intentional503 configuration guards and the existing documented ownership/missing-resource probes remain explicit.

| New endpoint                                                     | HTTP | Items | Newest item timestamp    | Stale |  ms | Zod/result                   |
| ---------------------------------------------------------------- | ---: | ----: | ------------------------ | ----- | --: | ---------------------------- |
| GET /api/v1/admin/data-quality                                   |  200 |    59 | 2026-12-04T00:44:17.363Z | false | 186 | pass                         |
| GET /api/v1/admin/data-quality/alerts                            |  200 |     6 | 2026-12-04T00:39:18.357Z | false |  12 | pass                         |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack |  404 |     — | —                        | —     |  12 | pass; missing incident guard |

Successful acknowledgement is covered on both databases rather than altering a real alert. The186ms cold summary is not a p95 performance claim. Full phase acceptance still follows after all nine foundation items, and broader performance/load/security/soak checks remain pending.

Reproduce the item checks with `node scripts/test.mjs tests/v13-quality-unit.test.ts tests/v13-quality-api.test.ts tests/rss.test.ts tests/api.test.ts tests/v4-providers.test.ts tests/v4-api.test.ts tests/news-audit.test.ts tests/v12-flags.test.ts tests/v12-stream.test.ts tests/availability-cache.test.ts tests/availability-job-cache.test.ts tests/availability-aggregates.test.ts tests/openapi.test.ts`. Complete source checksums are recorded with compressed logs in [v13-checks.json](verification/v13-checks.json). External source licences/attributions remain unchanged in DATA-SOURCES.md. No new provider or account was introduced.
