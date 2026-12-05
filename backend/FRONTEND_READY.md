# Frontend readiness — final qualification

Status: **final gates in progress**. Support APIs and developer tooling are
implemented. This report does not yet claim the final database suites or complete
eleven-state HTTP matrix pass.

The ordered [frontend plan](../FRONTEND-TODO.md) covers every inspected route,
new support consumers and admin work with endpoints/hooks, capabilities,
priorities and scenario acceptance. The [handoff](../FRONTEND-HANDOFF.md) covers
clean startup, five logins, scenarios/clock, N-device simulation, client/SSE,
errors and unavailable prerequisites.31 named hook references were checked
against the generated manifest. No frontend source was edited.

## Accepted checks

| Check                               | Result                                                                  | Evidence                                                          |
| ----------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Genuinely fresh setup               | Pass after SDK install-order correction                                 | verification/frontend-final-clean-setup-second.log                |
| SDK runtime import in frontend      | Pass                                                                    | verification/frontend-final-clean-sdk-import-second.log           |
| Frontend production build           | Pass, existing chunk-size warnings                                      | verification/frontend-final-clean-frontend-build.log              |
| dev:all                             | Fresh real API3342/forecast8038; existing5173 UI explicitly reused      | verification/frontend-final-clean-dev-all.log                     |
| Doctor                              | No failed checks; optional credential/licence/network warnings explicit | verification/frontend-final-clean-doctor.md                       |
| Clean demo CLI seed                 | Pass                                                                    | verification/frontend-final-clean-demo-seed.log                   |
| Clean baseline HTTP audit           | 404/404                                                                 | [full table](verification/audit-frontend-final-clean-baseline.md) |
| Clean demo browser/proxy states     | 11/11,38.6s                                                             | verification/frontend-final-clean-demo-browser.log                |
| Clean product/agent browser         | 5/5,18.3s                                                               | verification/frontend-final-clean-product-browser.log             |
| SDK                                 | 65/65,16 files;build/drift pass                                         | verification/frontend-final-sdk-tests-second.log                  |
| Route/OpenAPI/example coverage      | 338 operations including SSE;21 event payloads                          | verification/frontend-final-contract-check.log                    |
| Localization                        | 820 keys in all six locales;246 HTTP codes                              | verification/frontend-final-localization.log                      |
| Pi regression/static                | 86/86;68 files                                                          | verification/frontend-final-device-tests.log                      |
| Forecast tests/Ruff                 | 19/19;check and17-file format pass                                      | verification/frontend-final-forecast-second.log                   |
| Operations                          | 14/14                                                                   | verification/frontend-final-operations.log                        |
| Backend build/types/format          | Pass                                                                    | verification/frontend-final-backend-build.log                     |
| Maintenance regressions             | 352/352 on each database; subsequent SSE28/28 on each                   | [fix report](FRONTEND_FINAL_FIXES.md)                             |
| Narration cold-directory regression | 25/25 after reproducing ENOENT on a fresh checkout                      | verification/frontend-final-narration-clean-second.log            |

The clean checkout began with no dependencies, database, environment file or
Python environment. It uses an unchanged180-file local owner frontend copy,
SHA-256 `c85f07d37cbaee9538a1bede380f73549c3c73622ed9db7ccf7b8306db11f14e`.
All594 backend/src files match the main checkout. Since API36's2c09872 only the
canonical catalogue example changed there; request/response schemas excluding
examples are identical. These facts and copied artifacts are recorded in
[frontend-final-clean-rehearsal.json](verification/frontend-final-clean-rehearsal.json).
The clean checkout is on the same Windows machine, not a second physical host.

## API qualification

The warm clean real audit passes **406/406**. The complete eleven-state actual
HTTP matrix passes **9,229/9,229**, with all338 operations covered in every state.
[All eleven tables and scope](FRONTEND_FINAL_API.md),
[real table](verification/audit-frontend-final-clean-real-accepted.md),
[hash-bound API evidence](verification/frontend-final-api-qualification.json).

## Database qualification

Full PostgreSQL passes **9,845 tests**,4 expected skips,181 passed files in
1,291.32s on frozen1208133. Subsequent setup-only changes pass41/41 and TypeScript.
The full run skipped the opt-in live electricity test and three SQLite-specific
checks. [Full log](verification/frontend-final-full-postgres-third.log),
[setup follow-up](verification/frontend-final-setup-postgres.log).

**Pending:** the complete clean SQLite run, using the now-identical main/clean
test files and scoped fixture-setup allowances.

The initial cold real audit had no RSS data because this rehearsal deliberately
disabled jobs. Its two503 news rows and two downstream404 article writes were
retained, not accepted. A real ingestion then stored1,113 real articles with zero
fixture articles. No fixture loader ran in real mode. An earlier secondary audit
against the shared owner database stopped before HTTP checks because its second
connection was locked; the owner API's readiness/cities/name-day requests remained
healthy. The isolated clean real database avoids that shared runtime contention.

First and interrupted database-suite attempts remain unqualified; the fixes and
exact causes are in FRONTEND_FINAL_FIXES.md. Complete retry logs/tables will be
linked here before the task is marked finished.

## Practical limits

The browser gates verify their named flows and representative API states through
the frontend proxy, not all controls on every page. The full owner frontend is
not tracked on this backend branch; its owner must integrate it for hosted CI.
Hosted CI and physical Raspberry Pi/screen/touch/power tests were not run.
Missing provider credentials, licence approvals, unqualified forecast/model
data and product capabilities marked NOT_IMPLEMENTED stay explicit. Demo
previews do not enable billing, full photo scenes, organization management,
loan/solar, support/RMA or referrals. No payment, provider signup, external
delivery, real relay action or OTA install was performed.
