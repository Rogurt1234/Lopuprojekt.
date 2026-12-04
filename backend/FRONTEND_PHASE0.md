# Frontend readiness: clean-checkout gate

4 December 2026. Branch codex/frontend-ready, source71f2f38. A detached checkout began without node_modules, a database, .env or a forecast virtual environment. The owner's live database and uncommitted frontend were preserved.

| Check                                         | Result                                                                         | Evidence                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| npm run setup                                 | Passed; locked Node installs, 41 migrations, seed, isolated Python environment | [Setup](verification/frontend-ready-clean-setup-retry.log)                  |
| npm run dev:all                               | Real API3331, forecast8031; missing frontend explicitly skipped                | [Checks](verification/frontend-ready-phase0-checks.json)                    |
| npm run doctor                                | Passed                                                                         | [Full table](verification/doctor-frontend-ready-clean.md)                   |
| npm test                                      | 1426 passed, 2 expected skips, 126 passed files and 1 skipped file             | [Full log](verification/frontend-ready-clean-test.log)                      |
| New audit shape regressions                   | 3 passed in the main and isolated checkouts                                    | [Log](verification/frontend-ready-audit-shape-tests.log)                    |
| npm run test:ops                              | 14 passed in the clean checkout                                                | [Log](verification/frontend-ready-clean-final-ops.log)                      |
| npm run audit -- --base=http://127.0.0.1:3331 | 382/382 passed, no unexpected statuses accepted                                | [Complete endpoint table](verification/audit-frontend-ready-clean-final.md) |
| TypeScript                                    | Passed                                                                         | [Log](verification/frontend-ready-phase0-types.log)                         |

Setup previously required an uncommitted frontend, assumed a Windows py launcher, and could mishandle failed child startup. Setup now supports the checked-in backend alone, detects a working Python interpreter without Store aliases, uses locked installs and propagates child errors. The service launcher refuses real/mock reuse mismatches. Root setup, doctor, test and audit commands work in the clean checkout.

The first cold audit passed365/381. Weather, electricity, transport and market requests initially returned provider errors; background refreshes later supplied real data. The strict rerun passed382/382, including the official GOV.UK calendar import. [The original failure table](verification/audit-frontend-ready-cold-failed.md) remains available. The audit now validates error payloads with the error schema and still fails every unexpected HTTP status. No503 allowance, fixture fallback, longer API deadline or fabricated upstream observation was added. A cold unavailable source can still return a documented error; the client must handle this state.

The earlier SQLite stall did not recur. Temporary operation-only observation recorded no stalled operation or readiness failure in its retained five-minute window. This does not establish the old incident's cause or replace the later six-hour soak. No raw query arguments, personal records or credentials are recorded in that observation.

The first rehearsal exposed the Python-launcher bug. Automatic approval review rejected cleanup of that rehearsal with “blocked by policy”; it was preserved and a second fresh checkout was used. Rejected paths were not retried. The frontend owner still needs to commit their current UI for remote product E2E; its local files remain untouched.
