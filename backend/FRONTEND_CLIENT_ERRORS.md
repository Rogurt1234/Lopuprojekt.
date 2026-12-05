# Client error API36 qualification

Contract36/fixtures were committed as72a60fd before implementation. The two new
operations are `POST /client-errors` and administrator-only `GET /admin/client-errors`.
Every generated request/response/hook is in @hommik/api-client. Exact shapes and
curl examples are in [CONTRACT.md](../CONTRACT.md) and [API_EXAMPLES.md](API_EXAMPLES.md).

| Check                                           | Result           | Evidence                                                            |
| ----------------------------------------------- | ---------------- | ------------------------------------------------------------------- |
| SQLite focused integration/compatibility        | 473/473,13 files | verification/frontend-client-errors-compat-sqlite-accepted.log      |
| PostgreSQL focused integration/compatibility    | 473/473,13 files | verification/frontend-client-errors-compat-postgres-accepted.log    |
| SDK runtime                                     | 65/65,16 files   | verification/frontend-client-errors-sdk-tests-first.log             |
| Complete Pi agent regression                    | 86/86            | verification/frontend-client-errors-device-full.log                 |
| Pi static check                                 | 68 files         | verification/frontend-client-errors-device-check.log                |
| Frozen compiled real API                        | 406/406          | [complete table](verification/audit-frontend-client-errors-real.md) |
| Build/types, generated drift, both format gates | pass             | verification/frontend-client-errors-\*.log                          |

The compiled real audit used an owned3340 server, with scheduled jobs and outbound
email/push disabled. It submitted reports for its own temporary cookie account and
paired display, checked administrator visibility and removed the temporary account.
Normal real3001/demo3102 continued separately. No frontend code or real hardware
action was added. The full combined final suites/scenario matrix and Phase4 clean
rehearsal/handoff are still separate gates.

Reports store safe route templates/build versions, known error names, bounded
eight-character asset hashes/positions and only current verified attribution.
Raw message/stack/URL/filename text is discarded. Anonymous reports remain anonymous.
No external telemetry or notification is sent. The Pi7.2.12 proxy is online only,
binds generation0/paired generations, rejects foreign device ids and discards late
context changes. Intake is capped at10/IP/minute and20/account-or-display/minute;
its IP limiter precedes JSON parsing. The DB store defaults to14days/10,000 rows per
origin, with bounded configuration, oldest-first trimming and privacy-job cleanup.

Tests cover secret removal, safe route projection, anonymous/cookie/paired/unpaired
authority, rechecking revoked sessions/credentials/generations inside the transaction,
admin authorization, signed actor/filter cursors, mock states, strict real origins,
retention/store bounds/rate loops, optional configuration fallback, safe exports
and user/display deletion. An early compatibility run caught a new export-group
ordering difference; implementation now matches the declared registry/fixture.
The failed run is retained. Export21 includes59 groups, with owner-only clientErrors.

Real/demo backups passed SQLite quick_check before the migration; their protected
paths/hashes are in verification/frontend-client-errors-pre-migration-backups.json.
The PostgreSQL client was generated without changing SQLite aliases. All820 keys
in the six language bundles validate, with246 reviewed HTTP error codes. Missing
provider credentials retain their existing unavailable capabilities.
