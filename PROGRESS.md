# Autonomous night run

Updated: 4 December 2026, Europe/Tallinn. Branch: `codex/night-run`.

## In progress

Finish the API availability incident before Phase 1. Real audit: 289/289; offline audit: 239/239; news p95: 12.07 ms. The intermediate immutable `4dcdc00` SQLite run passed 866 tests with two expected skips; PostgreSQL passed 866 with one failure and one expected skip. The failure occurred at 23:47 Tallinn: a test assumed today still had a complete future official quarter-hour. Production correctly refused that incomplete window. Changed the test to a rolling 24-hour window and strengthened its assertion to exactly 15 minutes of official prices; all nine forecast-automation tests pass. No production planner behavior changed.

Restart the final matrix from the committed test correction, preserving the superseded run and its source hashes. Sequence: SQLite coverage → PostgreSQL → browser E2E → device/Python/static/launcher → offline/chaos → live electricity/audit/doctor. It stops on the first failure. The owner's frontend is copied without edits and hashed for local E2E, with a private Vite cache. Do not describe a running version as qualified. Build, TypeScript, formatting and localization passed previously; device 37 and forecast 19 tests passed previously. Phase 1 remains pending until this matrix passes.

Found and fixed a time-dependent test failure: notification scenarios queued using the wall clock but attempted delivery on 2 December 2026. Anchor only their Date clock; do not make production send future-queued mail early. All seven notification tests pass with the correction. The existing frozen full run is still useful for finding other failures and will be rerun with the corrected test.

The first clock correction affected shared fixture creation and dated some world events too far in the past. Narrowed the fake clock to only the two email scenarios and reset it after every test. Notification, event and existing delivery tests now pass together (31 tests). Production event timestamps and growth rules remain unchanged.

The immutable run also exposed Express rejecting the fixed PMTiles file when installed beneath a hidden directory. Serve its basename from an explicit asset root, resolve the asset independently of process cwd, and retain range handling. Four map tests now pass, including the hidden-install regression. Updated the older dashboard assertion to the already documented section statuses. The actual ten-second PostgreSQL outage/recovery test passed with the same API PID and retained SSE heartbeats; the final offline rerun passed all 239 checks.

Dependency verification: backend audit found zero vulnerabilities. The new root launcher had two reported advisories through concurrently 9.2.1 / shell-quote. Updated the exact concurrently pin to 9.2.5; its CLI works and the root audit now reports zero vulnerabilities. The three-service launcher correctly reused the existing API, frontend and forecast processes, and the proxy smoke passed.

Setup verification found that the existing uv-created forecast environment had no pip, so root setup would fail despite a working predictor. Added a bounded, offline ensurepip bootstrap when pip is missing. Exercised it against that actual environment, repeated it successfully, and pip check reports no broken requirements. Two persistent setup tests also pass, including a real temporary pip-less environment; the forecast CI job now runs them. No forecast dependency versions were changed. uv cache pruning removed unused cache entries; no database cleanup was attempted through another mechanism.

## Decisions and constraints

Cached article thumbnails had the same hidden-directory problem as the basemap. Added root-bound file serving, Zod key validation, JSON 416/404/503 handling, and JSON 400 for malformed URL encoding. Error responses now force no-store so image errors cannot be cached as successful content. Sixteen media/error checks and TypeScript pass. The contract behavior was documented before the change, with a P1 frontend handoff for per-image fallback. This correction will be included in the final repeated matrix.

Storage recovery continued through npm's documented cache-clean operation after verification left less than 400 MB. It reclaimed the recreatable download cache; installed dependencies were verified afterward. About 1.49 GiB was free immediately afterward. Reference: https://docs.npmjs.com/cli/commands/npm-cache/. Existing application databases and the manually blocked cleanup targets remain in place.

Outbound review found that SMTP phase timers and push DNS/send timers did not impose a total eight-second attempt budget. Added an aborting overall deadline covering those phases. Six new focused checks pass: the hard eight-second ceiling, abort races, cleanup, a positive-control SMTP wire exchange followed by deadline aborts, stalled push, and stalled DNS. The private subscription/inbox remains available for retries. TypeScript passes. No real mail or push was sent.

Reproduced another launcher defect: a malformed optional forecast URL exited nonzero and could cause concurrently to stop newly launched API/UI processes. Optional disable/configuration/missing-venv/process failures now exit successfully with a clear reason. Occupied ports are checked for a compatible service rather than accepting any HTTP response. Existing services are reused. The real three-service command also succeeds with a deliberately malformed forecast URL. Backend qualification remains pinned to `3c985ee`; launcher changes are separately exercised by persistent CLI integration tests and CI.

Main-database migration drift check completed with exit 0 and an empty migration using an isolated shadow database; the main database was not changed. Preserved the failed historical 24-hour soak as an explicit ENOSPC outcome with no reconstructed duration or resource metrics, and marked the older v10 report as historical.

- No questions: owner is asleep. Preserve existing user data and untracked frontend files.
- C: began at zero bytes free. Losslessly archived completed test/startup logs, with SHA-256 round-trip checks. `npm cache verify --logs-max=0` then garbage-collected 843,074,592 bytes (about 804 MB), retaining 2,787 valid cache entries. Run database suites sequentially to stay within the remaining space.
- Automatic approval review rejected recursive temporary PostgreSQL directory cleanup and removal of a redundant downloaded installer. Those targets remain in place. NTFS compression did not recover space. Package-manager cache maintenance succeeded.
- Continue in phase order; contract and fixtures precede implementations. Each numbered item gets its own commit. No UI components.
- No model, source entitlement, hardware test or soak success will be claimed without evidence.

## Owner needs to do

- Storage remains a constraint until enough disposable build/download cache can be safely reclaimed; otherwise free at least 3 GB outside the project or provide another drive.
- Frontend owner must commit the current frontend for remote CI; local E2E uses the existing working tree.

## Phase status

- Incident completion: in progress; storage constrained.
- Phase 1 foundations: pending until incident qualification passes. Existing basic admin devices/feeds/jobs/status reads and notification delivery will be extended, not duplicated. Order: admin operations and audit trail; scoped flags; data-quality monitoring; feedback; aggregate analytics; templated email; full push preferences; experiments; release notes.
- Phases 2–11 and backlog: pending, in the requested order. No speculative completion claims or placeholders have been added for them.
