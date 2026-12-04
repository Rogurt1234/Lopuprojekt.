# Phase 1 foundations acceptance

All nine foundation items are implemented. Their contracts and exact mocks preceded implementation. New user-facing controls remain documented frontend work; no frontend source was changed.

| Item                                               | Contract | Implementation            |
| -------------------------------------------------- | -------- | ------------------------- |
| Audited admin operations                           | v11      | c20a97c                   |
| Scoped feature flags and enforcement               | v12      | f7f25d4                   |
| Operational source quality and alerts              | v13      | ec19297                   |
| User/device feedback and reviewed labels           | v14      | 48529e7                   |
| Opt-in aggregate analytics                         | v15      | e81b842                   |
| Localized SMTP templates, consent and bounces      | v16      | fc65f39                   |
| Granular Web Push and durable delivery             | v17      | 7e810a7                   |
| Deterministic consented experiments                | v18      | c0f06d7                   |
| Localized release notes and device acknowledgement | v19      | included with this report |

Interrupted-job recovery and transactional completion fencing were separately committed as678731b. Current contract v19 has307 documented backend/operational examples,39 feature keys and privacy export19 with57 groups. Digest content remains10; the agent is7.2.5. Migrations30–39 were applied without resetting real SQLite and tested on PostgreSQL.

| Final check                      | Result                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| SQLite full unit/integration     | 1187 passed,2 expected skips;105 passed files +1 skipped                           |
| PostgreSQL full unit/integration | 1188 passed,1 expected skip;105 passed files +1 skipped                            |
| Browser E2E                      | 4 passed with the current frontend copied unchanged                                |
| Device                           | 58 passed;62 files checked; no hardware commands                                   |
| Forecast                         | 19 passed; Ruff check/format passed for17 files                                    |
| Launcher                         | 9 passed, including an actual offline pip bootstrap                                |
| Real API audit                   | 366/366 rows passed across307 operations; no HTTP500/schema failures               |
| TypeScript/build/format          | Passed                                                                             |
| Localization                     | 228 backend error codes                                                            |
| Curl examples                    | 307 passed syntax/argv checks;98 JSON bodies,186 Origin headers;0 network requests |

The provider runs overlap. Both skip the opt-in live Elering comparison; SQLite also skips the PostgreSQL-specific stream-order concurrency case. The forecast tests retain one upstream Starlette/httpx deprecation warning. The six-hour soak, broader load/security/restore work and physical acceptance remain Phase11 work after the remaining features; no success is claimed for them.

The final E2E copy contains all162 current frontend source/config assets, SHA-256 `9b762b5e9a1fc0a1cef92b673d197fbb8f3365f65c28b551d11033a823f00b03`. Runtime/test/device trees matched that snapshot and the owner frontend still matched afterward. The first copied harness left fonts behind a dependency junction and produced403s despite four passing flows; its evidence is preserved separately. A fresh copy with local dependency font assets passed the same four flows without font-serving errors. Documentation/audit tooling was adjusted separately; production runtime and test source stayed fixed during the gate.

The audit used the real database and a frozen compiled API on3002, with jobs and SMTP/VAPID delivery disabled in that process. The usual API on3001 remained real/ready with jobs enabled. Temporary audit accounts/devices, experiment drafts and future release notes were cleaned up. Real experiment/counter/ledger/release/acknowledgement/analytics/push-subscription counts were0 afterward. No real email, push, OTA, relay action or fleet message was sent. The future-note acknowledgement404 is an intentional guard; successful/idempotent acknowledgement passed in both isolated databases. Other expected configuration errors are labelled in the complete audit table.

Actual cron evidence records successful news, analytics retention, email retention, push delivery and push cleanup runs. Guarded empty delivery jobs prove scheduling, not recipient delivery. Interrupted dormant journal entries still await their next same-name acquisition; journal reconciliation neither replays work nor undoes external effects.

Evidence: [complete366-row audit table](verification/audit-phase1-foundations.md), [audit JSON](verification/audit-phase1-foundations.json), [test/log checksums](verification/phase1-checks.json), [matching runtime/frontend hashes](verification/phase1-runtime-manifest.json), [real health/data/migration/cron state](verification/phase1-real-state.json), [E2E result](verification/e2e-phase1.json), [curl argument validation](verification/curl-argv-qualified.json). Every endpoint has a [curl example](API_EXAMPLES.md).

Storage remains constrained. Reversible NTFS compression retained every file and checked every SHA-256 in inactive generated clients and copied text snapshots. Application data, active clients and all previously rejected cleanup targets remain intact. Bulk imports/model installation still need owner storage. Source/licence/provider credentials, browser/service-worker consent flows, frontend CI ownership and physical hardware needs remain listed in root PROGRESS.md and FRONTEND-TODO.md.

Next is Phase2 content, in the requested order. Preliminary source probes are research only; no translation/TTS integration has been enabled by this phase.
