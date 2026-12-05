# Frontend readiness: Phase 2 qualification

API30 is qualified for demo, clock, scenario, fleet-simulator and mock-contract
work. This completes Phase2 of the frontend-readiness task. Phase3 support APIs
and Phase4's final clean rehearsal/build plan/handoff remain pending.

The actual HTTP matrix passes **8,888/8,888**. Each state covers all324 registered
operations with requests carrying its actual header or SSE query. JSON reads
validate native and canonical schemas; authorized writes follow their normal
workflow once. Binary/redirect responses and typed SSE are also checked. Genuine
auth, validation and configuration errors retain their real statuses. An expected
400/401/404/503 is not a successful data result; every full table states its
expectation. No500 or schema failure was accepted.

| State | Checks passed | Selected operations | Full table |
| --- | ---: | ---: | --- |
| empty | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-empty.md) |
| stale | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-stale.md) |
| error-upstream | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-error-upstream.md) |
| error-not-configured | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-error-not-configured.md) |
| slow | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-slow.md) |
| breaking-news | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-breaking-news.md) |
| negative-prices | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-negative-prices.md) |
| no-tomorrow-prices | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-no-tomorrow-prices.md) |
| offline-device | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-offline-device.md) |
| subscription-lapsed | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-subscription-lapsed.md) |
| night-mode | 808/808 | 324 | [table](verification/audit-mock-scenarios-1796428156637-night-mode.md) |

Each linked table includes endpoint, actual status, item count, newest timestamp,
stale flag, elapsed milliseconds, schema result and notes. JSON retains selector,
representation and coverage. The slow state measures its required three-second
delay, including direct binary/redirect probes.

| Gate | Accepted result |
| --- | --- |
| SQLite full suite | 9,291 passed,2 expected skips;170 files;1,301.97s |
| PostgreSQL full suite | 9,289 passed,4 expected skips;170 files;1,165.80s |
| Frozen compiled real API | [389/389](verification/audit-frontend-phase2-qualified-real.md) |
| SDK | 54 tests/10 files; generated drift passes |
| Route/SSE inventory | 324 operations/21 typed event names |
| Localisation | 242 HTTP codes,525 catalogue keys in six languages; fixed labels pass |
| Product/agent browser | 5/5,12.1s |
| Demo browser/proxy states | 11/11,32.7s; native/canonical/reset checks |
| Build/typecheck/format | pass |
| Local CI configuration | 4/4; hosted CI not run |

Expected database skips are the opt-in live-provider test and provider-specific
SQLite/reconnect checks. No failed test was reclassified. Both suite controllers
exited0. The browser rehearsal checks representative API states through the
current frontend/proxy and main-shell visibility; it does not establish that
every frontend page is complete.

The [machine-readable gate](verification/frontend-ready-phase2-complete.json)
hashes50 retained artifacts. All553 files already present in backend/src at
9ed7e7b remain byte-identical. Full suites used ab8b470's corrected isolation tests;
the [continuity check](verification/frontend-phase2-suite-source-continuity.json)
records later audit/browser-tool changes separately. The matrix uses0b5ae52's
audit fix and the unchanged serving app. Later Contract31 types/copy and an
unregistered definition component do not add an HTTP operation or alter this
qualified app. They need their own registration/default/cache/API qualification.

Failures retained and corrected:

- Literal development-policy routes were shadowed by parameter routes. Static
  precedence was specified first and fixed with324 resolution probes and populated
  HTTP regressions.
- The audit initially applied the native error schema to canonical validation
  details. It now validates each representation's actual schema.
- Slow binary/redirect routes received no selector because the audit only retried
  JSON reads. Direct probes now carry it and enforce the delay; the failed808/814
  run remains preserved beside the final808/808.
- Full-suite setup had transferred/disabled shared technical fixture accounts,
  and a forecast test assumed only one fixture snapshot existed. Setup now owns
  its records and preserves shared personas; provenance is checked in production
  mode with all fixture history retained. Stopped suites and intermediate failures
  remain unqualified.

Run the matrix with `npm run audit:scenarios`, or one state with
`npm run audit:scenarios -- --scenario=stale`. The harness refuses production and
owns a fresh hash-bound test database; it cannot switch an arbitrary real/demo DB
into test mode. `npm run test:e2e:demo` runs the separate browser rehearsal.

The persistent demo, five public development logins and three-device simulator
are documented in [DEMO.md](../DEMO.md), [demo notes](FRONTEND_DEMO.md),
[clock notes](FRONTEND_CLOCK.md), [scenario notes](FRONTEND_SCENARIOS.md) and
[simulator notes](FRONTEND_SIMULATOR.md). Unsupported product modules remain
explicitly unavailable in real capabilities and read-only previews in the demo.
No UI source, real fixture fallback, external message or physical device action
was added. Hosted browser CI still requires the owner's frontend source and
lockfile integrated into this branch; local tests use the current frontend as
requested.
