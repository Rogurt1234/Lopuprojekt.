# Phase2.7 — reviewed-feedback classifier loop

Contract25 and exact fixtures were committed first as705ba0a. Migration41 adds model/version, active-head, evaluation, approved-example lineage and article-provenance tables for SQLite/PostgreSQL. Real SQLite was upgraded without resetting or rebuilding Article. Weekly Monday04:00 Europe/Tallinn training and audited evaluate/train jobs are implemented. The new data.classifier-learning flag is global; status/history remain reachable while learning/news ingestion is paused.

The feedback-rules-1 learner reads approved public RSS snapshots only, excludes private feedback text/actors/engagement, deduplicates reports per article/kind and holds out the newest quarter of story groups. It requires a measured gain, correct baseline controls and zero regressions. Runtime policy, metric consistency, baseline version, origin, source visibility and every approval hash are checked; ingestion rechecks through its transaction client. A late revoked label cannot be promoted. Missing/invalid models preserve static category/geotag rules. Location rules only reorder already-detected countries and use reference centroids. Daily cleanup prunes52-week history even when learning is paused, preserving active/article-referenced versions and historical version attribution. See [CLASSIFIERS.md](CLASSIFIERS.md) for limitations and operation.

| Measurement scope             | Training | Held out | Baseline accuracy | Candidate accuracy | Improved / regressed |
| ----------------------------- | -------: | -------: | ----------------: | -----------------: | -------------------: |
| Self-authored mechanism test  |       24 |        8 |             37.5% |               100% |                 5 /0 |
| Real category feedback        |        0 |        0 |       unavailable |        unavailable |         not measured |
| Real primary-country feedback |        0 |        0 |       unavailable |        unavailable |         not measured |

The synthetic result validates gates, not real-news quality. Real approved labels are absent: no model was activated, no label/accuracy was fabricated and the real evaluated run succeeded with INSUFFICIENT_LABELS/null metrics. Selection bias, unclustered paraphrases, missing historical feed annotations and country-only correction constrain interpretation. Current runtime reports both models unavailable.

SQLite/PostgreSQL each passed105 broad tests/10files plus34 retention/regression checks (33overlap:106unique tests/10files). Type/build/format,244 localized error codes,49 feature keys and all323 syntax/actual-argv curl examples passed. The final compiled real audit passed382/382 across323 operations, zero HTTP500/schema failures.

| Endpoint                                        | HTTP | Items | Newest                   | Stale |  ms | Zod  | Result |
| ----------------------------------------------- | ---: | ----: | ------------------------ | ----- | --: | ---- | ------ |
| GET /api/v1/admin/classifiers/status            |  200 |     2 | 2026-12-04T10:34:52.102Z | false |  30 | pass | pass   |
| GET /api/v1/admin/classifiers/accuracy?limit=20 |  200 |     2 | 2026-12-04T10:34:52.135Z | false |  25 | pass | pass   |
| POST /api/v1/admin/classifiers/retrain          |  202 |     — | 2026-12-04T10:38:12.787Z | false |  26 | pass | pass   |

The [complete audit table](verification/audit-phase2-classifiers-final.md) contains every endpoint and probe. [Checks](verification/v25-checks.json), [real state](verification/v25-real-state.json), [exact curl examples](API_EXAMPLES.md). All162 current frontend files retain their accepted hash. No frontend/device protocol, digest/export version, upstream/key/account, recipient delivery, playback, OTA or hardware action changed.

Early test failures exposed deliberately identical unclustered text grouping and unsuitable synthetic baseline controls; the self-authored corpus was corrected without lowering gates. The broad regression also exposed an older test's empty-database assumption: its retry now uses a controlled empty snapshot and explicitly verifies real lease acquisition/release, while the separate merge-race test still performs real DB materialization. Failure logs remain preserved. One route/import formatting issue was corrected. The full Phase2 SQL/PG/E2E/device/Python gate is running; subsequent phases remain pending.
