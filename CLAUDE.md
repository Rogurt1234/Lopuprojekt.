# Hommik: instructions for Claude

Claude owns the frontend: `/frontend` and `FRONTEND-PROGRESS.md`. Codex owns `/backend`, `/device`,
`/packages/api-client` and `CONTRACT.md` (see `AGENTS.md`). Do not write backend or device code; ask for changes in
`FRONTEND-PROGRESS.md` ("Backend requests"). Use only the generated `@hommik/api-client`; no hand-written fetch calls
or API types.

This machine is shared. Never stop a process you did not start (ports 3001 and 5173 belong to the owner), and never
use the owner's databases (`dev.db`, PostgreSQL `hommik` and `hommik_mock`). Tests run on their own throwaway
database (see below).

## Frontend testing

All commands run in `frontend/`.

- **While working:** run only the unit tests related to the changed files:
  `npm run test:related -- src/path/to/file.ts` (Vitest selects the tests that import it), or
  `npm test -- src/path/to/file.test.ts` for explicit test files.
- **At the end of each part:** the E2E smoke tests and the bundle size check: `npm run test:e2e` builds, checks the
  budgets on that build, then runs the smoke suite. `npm run check:part` adds the typecheck, lint, i18n check and all
  unit tests.
- **Only at the end of the whole task, or when explicitly asked:** visual regression at every screen size
  (`npm run test:visual`), the 2-hour unattended display run (`npm run test:soak`) and Lighthouse.
- **Quiet output:** the reporters print failures and a final summary only (Vitest and Playwright `dot`). Save
  machine-readable results separately (`node scripts/bundle-report.mjs --json <file>`, Playwright
  `--reporter=json`), not in the console.

`npm run test:e2e` (`scripts/e2e.mjs`) starts a private stack on free ports: a `hommik_e2e_<random>` PostgreSQL
database made by the backend's isolation helper (dropped afterwards), the backend in mock mode and `vite preview`
of a fresh build in the system temp folder (never `frontend/dist`, which other tools may be serving). It stops only
the processes it started. `--keep` leaves the stack running for manual checks; stop it with Ctrl+C or the stop file
it prints (a forced kill leaves its database behind). `--no-build` reuses the last build.

`node scripts/display-sim.mjs --setup-state=<fixture> --web <preview origin>` shows /ekraan against Codex's Pi setup
simulator (the states in `device/fixtures/setup.json`).

Budgets for the bundle check are in `frontend/bundle-budgets.json` (initial JavaScript per entry, gzip).
