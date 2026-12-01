# V8 verification and delivery status

Phase 1 implementation includes HTTP/DNS/redirect/size hardening, cookie-write protection, safe administrator bootstrap, distributed job and stream coordination, request-correlated logs, private metrics, fetch dead letters, backups, deployment configuration and browser/device test tooling. The remaining feature phases have not been implemented in this snapshot. No frontend UI was edited or staged.

The current frontend is used locally for browser tests. As requested by its owner, its entirely untracked source is left for that owner to commit. CI requires the source and lockfile, and reports a clear failure if they are missing.

| Check                         | Completed evidence                                                                                                                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SQLite unit/integration suite | 389 passed; two intentional skips: opt-in external-source suite and PostgreSQL-specific append-lock test                                                                                        |
| Service coverage              | 93.19% lines, 80.60% branches                                                                                                                                                                   |
| PostgreSQL                    | Final full suite: 390 passed, one opt-in live-suite skip, including the PostgreSQL append-lock test                                                                                             |
| Product browser E2E           | Four passed: current registration/onboarding/login UI, browser API pairing, hand-calculated electricity totals, simulated display rotation and offline cache                                    |
| Agent tests                   | 18 passed, including cooldown recovery and UTF-8/size handling                                                                                                                                  |
| Real API audit                | [181/181 rows across 143 operations](verification/audit-v8-phase1.md); [machine-readable results](verification/audit-v8-phase1.json)                                                            |
| PostgreSQL backup/restore     | [Six checks passed](verification/backup-v8.json): dump, restore, Unicode/binary equality, corruption rejection, non-empty-target rejection and 14-day retention                                 |
| Dependency audit              | [Zero advisories](verification/npm-audit-v8.json)                                                                                                                                               |
| Long soak                     | Pending real 24-hour duration; the live report is `verification/soak-v8.json` and is intentionally ignored while changing. Qualification runs remain labeled `short-run`, never a 24-hour pass. |

The soak measures both upstream agent reconnects and local browser connections. The local browser stream can remain open during an upstream outage. Every injected outage checks that the original cached feed is served and the agent reconnects afterward; the test does not reset its cooldown to force recovery. Earlier qualification runs were restarted after fixing a cooldown bug and correcting these counters. Those restarts do not count toward the required duration.

The final 24-hour measurement started at **2026-12-01 07:23:27 UTC** (09:23 Tallinn). Its earliest completion is **2026-12-02 07:23:27 UTC**. The qualification run completed 110.6 real seconds with three verified cache/reconnect recovery cycles; its `passed:false` correctly means it is not a 24-hour pass. The live report remains authoritative if the run is interrupted or fails.

The real server uses real cached/provider data with jobs enabled. It never substitutes fixtures for unavailable services. Missing provider keys and permission-dependent sources remain explicitly unavailable. The source probe scripts recorded actual access/content checks; authenticated integrations cannot be claimed live-tested without their credentials.

Docker is unavailable on this workstation. Compose/workflow syntax and the PostgreSQL scripts were checked locally, but container deployment, ACME HTTPS and a real traffic switch still require staging. Configure protected production environment reviewers and a dedicated deployment runner before use. Physical Pi flashing, Wi-Fi, touch and power-loss tests require hardware and are not represented by the simulator.

See [REVIEW.md](REVIEW.md), [SECURITY.md](SECURITY.md), [operations](../ops/README.md), [CONTRACT.md](../CONTRACT.md) and [every endpoint's curl example](API_EXAMPLES.md).
