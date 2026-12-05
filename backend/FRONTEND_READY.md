# Frontend readiness — complete

API36 and the backend handoff are qualified on `codex/frontend-ready`. Phases 0–4 are complete. No frontend code was edited.

Use the [handoff](../FRONTEND-HANDOFF.md) for setup, five demo logins, scenario
and clock controls, N-device simulation, generated client/SSE and error codes.
The [ordered build plan](../FRONTEND-TODO.md) covers every inspected route plus
new consumers/admin work, with endpoints/hooks, capabilities, priorities and
acceptance states. Existing frontend source is marked separately from UI work.

| Gate                                                         | Accepted result                                                                            | Evidence                                                                                                                                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full clean SQLite                                            | 9,847 passed, 2 expected skips; 182 passed files; 1341.73s                                 | [log](verification/frontend-final-clean-full-sqlite-fifth.log)                                                                                                                                |
| Full PostgreSQL                                              | 9,845 passed, 4 expected skips; 181 passed files; 1291.32s                                 | [log](verification/frontend-final-full-postgres-third.log)                                                                                                                                    |
| PostgreSQL setup follow-up                                   | 41/41; TypeScript passes                                                                   | [log](verification/frontend-final-setup-postgres.log)                                                                                                                                         |
| Final fresh real API                                         | 406/406 across 338 operations                                                              | [complete table](verification/audit-frontend-final-last-real.md)                                                                                                                              |
| Every actual HTTP scenario                                   | 9,229/9,229; 11 states,338 operations each                                                 | [eleven full tables](FRONTEND_FINAL_API.md)                                                                                                                                                   |
| Clean demo baseline                                          | 404/404                                                                                    | [table](verification/audit-frontend-final-clean-baseline.md)                                                                                                                                  |
| Fresh setup / SDK runtime import / frontend production build | Pass after setup-order fix                                                                 | [setup](verification/frontend-final-clean-setup-second.log), [import](verification/frontend-final-clean-sdk-import-second.log), [build](verification/frontend-final-clean-frontend-build.log) |
| dev:all / doctor                                             | Fresh real API/forecast; existing 5173 frontend explicitly reused; no failed doctor checks | [startup](verification/frontend-final-clean-dev-all.log), [doctor](verification/frontend-final-clean-doctor.md)                                                                               |
| Clean demo seed / browser states                             | Seed passes; 11/11 browser/proxy states, 38.6s                                             | [seed](verification/frontend-final-clean-demo-seed.log), [browser](verification/frontend-final-clean-demo-browser.log)                                                                        |
| Clean product/agent browser                                  | 5/5, 18.3s                                                                                 | [log](verification/frontend-final-clean-product-browser.log)                                                                                                                                  |
| SDK                                                          | 65/65, 16 files; build and generated drift pass                                            | [tests](verification/frontend-final-sdk-tests-second.log), [drift](verification/frontend-final-sdk-drift.log)                                                                                 |
| OpenAPI/examples / localization                              | 338 operations, 21 SSE payloads; 820 keys in 6 locales; 246 HTTP codes                     | [coverage](verification/frontend-final-contract-check.log), [localization](verification/frontend-final-localization.log)                                                                      |
| Pi regression / static checks                                | 86/86; 68 files                                                                            | [tests](verification/frontend-final-device-tests.log), [static](verification/frontend-final-device-static.log)                                                                                |
| Forecast / Ruff                                              | 19/19; check and 17-file formatting pass                                                   | [log](verification/frontend-final-forecast-second.log)                                                                                                                                        |
| Operations / final formatting                                | 14/14; formatting passes                                                                   | [operations](verification/frontend-final-operations.log), [format](verification/frontend-final-format-last.log)                                                                               |
| Existing owner runtime smoke                                 | 6/6; real mode, DB OK, ready, fresh news, cities, capabilities and frontend                | [report](verification/frontend-final-main-smoke.json)                                                                                                                                         |

Expected skips are explicit: SQLite skips the opt-in live electricity test and
the PostgreSQL commit-order race; PostgreSQL skips that live test and three
SQLite-only recovery/lock/disconnect checks. No failed test was reclassified.
Both complete-suite controllers exited 0.

## Fixes and provenance

Clean setup exposed a real packaging defect: frontend installation copied the
SDK before its compiled files existed. Setup now builds the SDK first. Earlier
module-import failure and corrected clean-install evidence are retained.

The full suites found outdated error/page counts, an incomplete catalogue
example, stale DB/audit stubs, a test reader parsing partial SSE JSON, two
narration tests assuming an ignored temporary parent, and fixture setup exceeding
30 seconds. The SSE reader now waits for complete frames and decodes split UTF-8.
Complete-fixture beforeAll callbacks explicitly allow 60 seconds; global hooks,
individual test budgets and assertions remain unchanged. The
[maintenance report](FRONTEND_FINAL_FIXES.md) retains failures and focused results.

Full PostgreSQL used frozen commit 1208133. Structural comparison proves the subsequent
29 test-file edits change only setup allowances/two mkdir calls. Their follow-up
passes 41/41, and all final main/clean test files match. The complete clean SQLite
run uses those identical final files. All 880 compared source/test/SDK/operations
files match between checkouts; the180-file owner frontend copy is unchanged.
No serving handler changed since API36 qualification; the catalogue-example
correction leaves all request/response schemas identical outside examples.

The isolated real database contains 1,113 real RSS articles. Its post-audit
[provenance guard](verification/frontend-final-clean-real-provenance.json) passes
with zero fixture articles, caches, streams, images or client errors. Cold real
startup with jobs deliberately disabled first returned two503 news errors and
two dependent404 writes (402/406); that failed table is retained. Real ingestion
resolved the missing observations, and both subsequent real audits pass406/406.
No fixture fallback was used.

[The completion manifest](verification/frontend-ready-complete.json) records
source fingerprints, gate results, limitations and SHA-256 values for evidence.
The API-specific manifest is an earlier scoped checkpoint; this report and the
completion manifest supersede its then-pending database status.

## Practical limits and owner work

This was a fresh checkout on the same Windows machine, initially without
dependencies, development DB, environment file or Python environment; it was not a
second physical computer. dev:all explicitly reused the existing 5173 UI; browser
tests separately launched the unchanged clean frontend on 4180. The browser
gates prove named flows/representative API states, not every control on every page.

The owner must integrate the frontend source for hosted CI, which was not run.
Provider credentials/licence approvals, qualified model/data availability and
physical Pi/screen/touch/power acceptance remain explicit prerequisites. See
DATA-SOURCES.md, FORECAST.md and capabilities for individual reasons. Read-only
demo previews do not enable NOT_IMPLEMENTED billing, full photo scenes, organization
management, loan/solar, support/RMA or referrals. No payment, provider signup, external
delivery, real relay action or OTA install was performed.
