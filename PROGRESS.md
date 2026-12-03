# Autonomous night run

Updated: 4 December 2026, Europe/Tallinn. Branch: codex/night-run.

## Done

Completed the API availability incident before starting new features. Runtime and tests at b3771c2 passed the full acceptance matrix:

| Check                                       | Result                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------- |
| SQLite unit/integration                     | 875 passed, 2 expected skips                                                     |
| PostgreSQL unit/integration                 | 876 passed, 1 expected skip                                                      |
| Browser E2E                                 | 4 passed using the current frontend, copied without edits                        |
| Device                                      | 37 passed; 55 files checked without physical Pi commands                         |
| Forecast                                    | 19 passed; Ruff lint/format passed                                               |
| Build, formatting, TypeScript, localization | Passed; 181 localized backend error codes                                        |
| Launcher/setup/proxy                        | 10 passed                                                                        |
| Isolated real-mode offline audit            | 239/239 passed with optional keys absent and 39 provider hosts blocked           |
| Ten-second PostgreSQL outage                | Passed; same API PID, recovery, JSON health/readiness and SSE heartbeat retained |
| Live Elering comparison                     | 1 passed                                                                         |
| Real endpoint audit                         | 289/289 passed across all 236 contract operations                                |
| Doctor                                      | 61 ok, 15 warnings, no failures                                                  |

Service coverage: statements 90.37%, branches 80.38%, functions 92.23%, lines 92.34%. News p95 was 35.26 ms across 30 sequential top-feed reads; the separate cold request was 636.01 ms. This is a microbenchmark, not a concurrent load claim. All four original Vite proxy probes now return JSON 200. Actual news cron runs at 00:50 and 01:00 Tallinn succeeded, with all 22 active feeds subsequently healthy. The current top 20 has no duplicate ids, clusters, headlines or detected paraphrases and passes source/topic limits; 3,800 stored articles have real provenance.

Root cause: Vite had no backend listener and returned an empty 500. The normal old start also delayed listening about 35 seconds behind initialization. The original termination cause remains unproven; ENOSPC invalidated the historical soak. Fixed startup/readiness, real-cache fallback and errors, independent sections, provider deadlines, SSE, static offline map, pairing and transport. Follow-up fixes cover hidden file roots, malformed media URLs, optional launcher failures, pip bootstrap, dependency advisories, midnight test windows, and false failed jobs caused by applying the HTTP cache wait to workers. Real upstream failures remain visible; no fixtures were added to real paths.

Full root causes, the complete 76-row doctor table, 289-row audit table and 22-source feed table: [incident report](backend/INCIDENT-2026-12-03.md). Reproducible curl examples: [API examples](backend/API_EXAMPLES.md). Exact source/log checksums: [qualification](backend/verification/incident-qualification.json), [evidence](backend/verification/incident-final-evidence.json), [source comparison](backend/verification/incident-source-equivalence.json). Earlier failed/superseded attempts remain preserved rather than rewritten.

## In progress

Phase 1, item 1: CONTRACT.md v11 and matching mock documents now specify 31 new admin/consent endpoints, additive filters on two existing endpoints, the new private broadcast event and scoped privacy export. FRONTEND-TODO.md has page/priority handoffs. This specification and fixture step precedes all implementation. Next: schema/migrations, authorization/audit, services/routes, agent log protocol, tests and audit coverage. No new Phase 1 endpoint is active yet; this item remains in progress.

## Decisions and constraints

- Work in phase order. Contract and exact fixtures precede new endpoints; small commits per numbered item. Backend/device/integrations only; UI handoffs go to FRONTEND-TODO.md.
- No questions while the owner is asleep. Missing keys/accounts/hardware become explicit unavailable states behind flags; no external accounts, payments, real email/push or relay actions were created during acceptance.
- Keep the owner's untracked frontend intact. E2E copied and hashed its 162 source/config files; the current frontend still matches that copy.
- Source/runtime/test hashes remained fixed during qualification. Only progress documentation changed. A nested-copy formatter inheritance error was preserved and resolved by checking in the normal project context; no source formatting defect was hidden. The final E2E copy contains its font assets locally.
- Space began at zero bytes. Lossless log archives and documented npm cache maintenance reclaimed disposable storage. The closed, unreferenced generated GTFS probe DB was archived from 555 MiB to 151.3 MiB, SHA-256 round-trip verified before retiring its duplicate. Every original byte remains in the gzip archive. The main database was not reset; its size stayed 1,190.63 MiB. [Archive record](backend/verification/gtfs-probe-archive-incident.json).
- Automatic approval review rejected older temporary PostgreSQL directory and redundant installer cleanup. Those exact targets remain intact; no alternate deletion method was used. Current free space recovered to about 1.36 GiB after test cleanup. Bulk GTFS import remains guarded below 2 GiB.
- No physical hardware, Docker image or soak success is claimed. The previous 24-hour soak failed with ENOSPC; the requested six-hour soak belongs after the new features and final quality pass.

## Owner needs to do

- Free at least 3 GB outside the project or provide another drive for larger imports, builds and the eventual soak. Keep the application database.
- Have the frontend owner commit the current frontend and lockfile for remote CI. Local E2E uses the existing working tree as requested.
- Configure optional provider access when wanted: FINNHUB_KEY / ALPHAVANTAGE_KEY, or TWELVE_DATA_KEY with the required external-display entitlement and approved symbols; FIRMS_MAP_KEY; AISSTREAM_KEY; permitted OpenSky access; ENTSOE_TOKEN; FINGRID_API_KEY. Keys alone do not grant redistribution rights.
- Before commercial launch, resolve publisher summary/image rights, hosted weather access and every source marked unclear in DATA-SOURCES.md. OpenSky terms/access and Polymarket connectivity remain warnings, not API failures. No paid plan/account was opened.
- To enable delivery, configure SMTP_HOST/SMTP_FROM and any required credentials, VAPID public/private keys and subject, plus separate Google/Outlook calendar OAuth credentials/redirects. No real mail, push or calendar write was sent during qualification.
- Physical acceptance still needs a Raspberry Pi, display/touch, any optional sensors, and real Home Assistant/Shelly loads. Simulations do not qualify hardware or authorize a real load.
- Coordinate the frontend P0/P1 changes listed in FRONTEND-TODO.md: independent section states, typed errors/502 recovery, offline basemap, pairing without an account on the display, and image fallback.

## Phase status

- Incident completion: done, fully qualified at b3771c2; report/evidence commit follows.
- Phase 1 foundations: item 1 contract/fixture preparation; items 2-9 pending. Order: admin operations/audit; scoped flags; data quality; feedback; aggregate analytics; templated email; full push preferences; experiments; release notes.
- Phases 2-10: pending in the requested order.
- Phase 11: pending after features, including the actual six-hour soak, broader performance/security/restore checks and documentation.
- Backlog: pending after all phases. No speculative completion claims or placeholder implementations.
