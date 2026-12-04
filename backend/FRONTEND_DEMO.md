# Frontend-readiness Phase 2.1: isolated demo seed

Contract-first commits: `ccdccb6` for the seed/catalogue and `a2381cf` for parcel
previews. [DEMO.md](../DEMO.md) contains commands, personas and limitations.

The original demo seed command omitted mock mode and could not safely load its
fixtures. It now owns a new `var/demo/demo.db`, pins explicit mock mode, refuses
production before database commands, keeps stable local secrets and disables
live ingestion/outbound delivery. Existing fixture-only home/household workers
remain active to service mock interactions. The older `demo.db`, operator `.env` and live database
are preserved. Plain `dev:mock` keeps its previous dataset.

Persistent `dev:mock -- --demo` creates five personas, a three-person household,
two paired personal displays, one unpaired display and five organisation screens.
The organisation owner has a separate explicit site-admin role. Technical maps
login is disabled. Credentials are re-sealed for the new user scope; a changed
device owner advances its generation and discards old private plans/actions.
Ordinary restarts preserve edits. Explicit repeat seeding refreshes named rows
while preserving unrelated notes and stable ids/generations.

Thirty days of prices, forecast snapshots and engagement accompany calendar,
lists, reminders, notifications, home integrations and automation savings.
Synthetic savings use the actual dated final-price calculator, not duplicated
tariff constants. Forecast fixtures remain explicitly synthetic and are not
backtest evidence.

The new authenticated `GET /demo/catalog` returns one seed account's immutable
private snapshot, with no-store caching. Nine modules cover unfinished product
layouts and all defined parcel states. Every preview is read-only and
`NOT_IMPLEMENTED`; actual production capabilities remain unavailable. Real parcel
responses remain manual bookmarks with no fabricated automatic status. Generated
abstract WebP images contain no people or EXIF. No production photo, loan,
billing, RMA, support, referral or organisation-management CRUD is claimed.

## Qualification

| Check                                     | Result                               | Evidence                                              |
| ----------------------------------------- | ------------------------------------ | ----------------------------------------------------- |
| SQLite focused regressions                | 618 passed / 7 files                 | `verification/frontend-demo-sqlite-fixed-tests.log`   |
| PostgreSQL focused regressions            | 577 passed / 5 files                 | `verification/frontend-demo-postgres-fixed-tests.log` |
| Full SQLite demo assembly/repeat seed     | 6 acceptance groups passed           | `verification/frontend-demo-world-1796417180442.json` |
| Full PostgreSQL demo assembly/repeat seed | 6 acceptance groups passed           | `verification/frontend-demo-world-1796417020942.json` |
| Strict real audit                         | 384/384 passed                       | `verification/audit-frontend-demo-ready-real.md`      |
| OpenAPI coverage/examples                 | 324 operations / 21 events, complete | `npm run contract:check`                              |
| Client tests                              | 49 passed / 9 files                  | `npm run client:test`                                 |
| Client drift/types/build                  | Passed                               | `npm run client:check`, `npm run client:build`        |
| Backend types/build                       | Passed                               | `verification/frontend-demo-build-result.json`        |

Tests cover exact native/canonical fixtures, ownership/provenance checks,
production/real/ordinary-mock refusal, login requirements, image format/EXIF,
all parcel preview states, malformed secret handling, production/path guards,
stable secrets and published schema coverage. Full demo acceptance exercises all
five logins, unavailable capabilities, site-admin separation, family/screens,
encrypted scopes, history, restart preservation and repeat seeding on both
providers. CI runs `verify:demo` after coverage.

The first broader run found three outdated test expectations: an old page count
and two checks reading only the v27 example dictionary. Tests now use the full
canonical example catalogue and the new page count. The first audit started
during a development reload, reported SERVICE_STARTING and stopped incomplete
(7/113); it remains preserved. After readiness returned 200, the unchanged audit
completed 384/384. No expected status or upstream deadline was relaxed.

These are focused qualification results for this numbered increment. The
complete Phase 2 gate, scenario/clock controls, simulator upgrade, mock/scenario
matrix, Phase 3 APIs and final handoff remain due. The complete Phase 1 SQLite
and PostgreSQL gates are recorded separately in [FRONTEND_PHASE1.md](FRONTEND_PHASE1.md).
No frontend source, provider credentials, production delivery or hardware changed.

## Runtime follow-up

The actual root `dev:mock -- --demo` launcher runs on localhost3102. Eight HTTP
checks cover readiness, anonymous refusal, all five private nine-module snapshots
and real-server refusal. A startup observation exposed a shared refresh key for
Home Assistant/Shelly: the user and30-second bucket were included, but the
integration id was missing. Periodic refreshes now use all three. Two-provider
queueing/retry checks and existing home API/unit regressions pass28 tests on each
database. Both live demo integrations subsequently reported recent successful
refreshes, with no repeat conflict in the bounded observation. This is not a
soak-test claim. See `verification/frontend-demo-server-smoke.json` and
`verification/frontend-demo-home-refresh-live.json`.

Mock home/household workers intentionally remain active to service simulated
interactions despite `JOBS_ENABLED=false`; the documentation now distinguishes
those workers from disabled live ingestion and outbound delivery.

A later strict real audit found a new-device feed request exceeding its8-second
deadline, then stopped because the audit parsed its error as a successful feed.
That incomplete341/343 result remains open investigation; the previous384/384
result is not a qualification of this new failure. Scenario implementation waits
for the feed and audit-continuation fixes.
