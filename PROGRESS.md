# Autonomous night run

Updated: 3 December 2026, Europe/Tallinn. Branch: `codex/night-run`.

## In progress

Finish the API availability incident before Phase 1. Code through `743a0bd` is committed. Real audit: 289/289; offline audit: 239/239; news p95: 12.07 ms. TypeScript, formatting and localization passed; device 37 and forecast 19 tests passed. Full database suites and the final chaos/E2E qualification require a rerun after resolving disk pressure.

## Decisions and constraints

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
- Phases 1–11 and backlog: pending, in the requested order.
