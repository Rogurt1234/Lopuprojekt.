# Phase1.5 — opt-in daily aggregate analytics

The v15 contract, six exact endpoint fixtures, 37-key flag fixture and version15/51-group privacy fixture preceded implementation in da5dce2. Migration34 was deployed to real SQLite without reset and exercised on PostgreSQL. Collection is opt-in and gated by data.analytics; account consent defaults off. No external analytics provider or source was added.

Accepted observations normalize immediately to Europe/Tallinn day/event/feature/scene counters. There is no raw analytics event table, user/device column or behavioral profile. Retry ledgers hold only a globally random UUID's HMAC and a hash of sanitized daily counts, expire after48h and have no subject relation. Counter retention is13 calendar months. Existing engagement/recommendation history is not reused. Consent rows are requester-only in portable export and cascade on account erasure; unlinkable global totals expire independently.

Account mutations and collection serialize with disable/ownership checks. Device collection requires the composed-view generation header through the UI/agent/server/transaction boundary. Agent7.2.3 provides online-only consent reads and does not resurrect cached opt-in. Consent/flag blocks return202 with ignored counts and write no counters or retry record. Anonymous collection requires the caller's explicit first-party consent assertion; an anonymous caller withholding its session cannot be linked to an account preference. These counts are operational totals, not billing evidence.

Admin trend reads use three grouped queries in one consistent serializable transaction, a30-second cache and real-cache stale fallback. Date validation, bounded enum inputs, event-unit limits, body rejection, abuse limits, idempotency/conflicts and safe integer checks prevent unbounded/raw input from entering aggregates. A real empty database returns empty arrays and zero totals.

| Check                           | Accepted result                                  |
| ------------------------------- | ------------------------------------------------ |
| SQLite targeted regression      | 170 passed,11 files                              |
| PostgreSQL migration/regression | 105 passed,9 overlapping files                   |
| Device                          | 49 passed;59 files checked; no hardware commands |
| TypeScript, build, formatting   | Passed                                           |
| Localization                    | 218 backend error codes                          |
| OpenAPI/curl generation         | 284 operations                                   |
| Real endpoint audit             | 343/343 passed; no HTTP500/schema failure        |

SQLite/PostgreSQL selections overlap and are not distinct case counts. Tests cover all endpoint authorization/success/error paths, consent and flag gates, zero writes when blocked, anonymous assertions, generation races, concurrent retries/conflicts, transaction rollback, DST normalization,13-month retention,48h ledger expiration, consistent sums/filtering, stale fallback, production fixture exclusion, explicit mock loading and portable export isolation. The device suite checks late response fencing and online-only settings.

| New endpoint                               | HTTP | Items | Newest | Stale |  ms | Zod/result           |
| ------------------------------------------ | ---: | ----: | ------ | ----- | --: | -------------------- |
| GET /api/v1/me/analytics-settings          |  200 |     — | —      | false |   5 | pass                 |
| PUT /api/v1/me/analytics-settings          |  200 |     — | —      | false |  14 | pass; stays off      |
| POST /api/v1/analytics/events              |  202 |     — | —      | false |  14 | pass; consent off    |
| GET /api/v1/admin/analytics                |  200 |     0 | —      | false |  22 | pass                 |
| GET /api/v1/devices/:id/analytics-settings |  200 |     — | —      | false |   9 | pass; virtual device |
| POST /api/v1/devices/:id/analytics/events  |  202 |     — | —      | false |  15 | pass; consent off    |

The full [343-row table](verification/audit-phase1-analytics-compiled.md) and [JSON](verification/audit-phase1-analytics-compiled.json) use a temporary compiled real-mode API on port3002 with jobs disabled. The usual real dev API on3001 remained running with scheduled jobs enabled. This keeps qualification independent of the dev watcher's reload behavior. The [first audit](verification/audit-phase1-analytics-final.md) is preserved as failed:47 rows failed in an incomplete111-row run after its dev server process was replaced. The precise watcher trigger was not established. Both APIs subsequently returned200/real/ready; this is not evidence of a persistent HTTP500.

The [real-state capture](verification/v15-real-state.json) confirms zero real counters, retry ledgers and consent rows after the audit, matching the pre-audit state. Audit subjects are temporary and device commands are virtual; no production analytics, actual email/push, physical device command or fleet broadcast was generated. A real03:30 Tallinn cron JobRun completed retention successfully in1.060s.

An initial Prisma array-transaction query failed TypeScript inference for groupBy aggregates. The accepted implementation uses separately typed grouped reads inside an interactive serializable transaction, with the failure test targeting that transaction. Earlier test/audit artifacts are retained and labelled; [checksums and logs](verification/v15-checks.json) identify accepted evidence.

Reproduce the SQLite selection with `node scripts/test.mjs tests/v15-analytics-api.test.ts tests/v15-analytics-unit.test.ts tests/v14-feedback.test.ts tests/v13-quality-api.test.ts tests/v12-flags.test.ts tests/v12-rules.test.ts tests/v11-admin.test.ts tests/v10-privacy.test.ts tests/openapi.test.ts tests/api.test.ts tests/v5-v7.test.ts`. Run `npm run audit:api -- --base=http://127.0.0.1:3002 --label=phase1-analytics-compiled` against a frozen real-mode build. The full-suite phase gate follows after all nine foundation items. UI consent, hooks and admin trends are in FRONTEND-TODO.md; no frontend code was changed.
