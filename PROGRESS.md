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

Phase 1, item 1 is complete. CONTRACT.md v11 and all31 exact mock responses were committed before implementation (3e2a6b7); a follow-up distinguishes agent capability from renderer version (db1b32f). Migration30 works on SQLite and PostgreSQL; the real SQLite database was upgraded without reset. Implemented audited admin reads/mutations, serialized account disable/session revocation, observed source metrics, durable safe-job requests, flag storage, generation-scoped broadcasts, curation, feedback review and owner-consented structured diagnostics. Curation reaches cached feeds/digests, saved news, search, events, country timelines, map features and short links, with merge/expiry checks. Privacy export now contains47 groups; account erasure removes diagnostic and authored broadcast/replay contents while anonymizing retained operational policy.

Item1 verification: SQLite96 passed +1 expected skip across10 files, plus43 passed in two additional ranking/device files; PostgreSQL71 passed across8 files and a final19-test overlapping subset including the added erasure case. Device43 passed and57 files checked without hardware commands. Build/typecheck/format passed and204 backend error codes are localized. The stable real-server audit passed326/326 rows covering all267 contract/operational examples, with no HTTP500 or failed schema. Five intentional503 configuration guards remain clearly labelled; no outbound delivery is claimed. All31 new operations returned validated success. The earlier edit-interrupted audit and first two corrected fixture assumptions are retained as failed/superseded evidence. [Item1 report](backend/V11_ADMIN_NOTES.md), [complete326-row table](backend/verification/audit-phase1-admin-final.md), [JSON](backend/verification/audit-phase1-admin-final.json).

Item1 implementation is committed as c20a97c. Phase1 item2 is complete: CONTRACT.md v12 and complete36-key decision fixtures preceded implementation. Migration31 adds internal verified organisation membership and generation-bound assignments; SQLite was upgraded without reset. Implemented scoped decisions/export version12 (49 groups), global kill switches, deterministic rollout, bounded cache and fail-closed behaviour. Optional services/cache/network, jobs, live sockets and per-viewer streams enforce the policy; scoped feeds cannot resurrect disabled content. Safety OFF and acknowledgements remain usable. Agent7.2.1 treats feature503s as online policy decisions without stale private fallback.

Item2 verification: SQLite143 passed across15 files; PostgreSQL63 passed across6 overlapping files; device44 passed/57 files checked, no hardware actions. Local sockets prove shutdown/re-enable and live viewer isolation. Typecheck/build/format passed;207 backend error codes are localized. The stable real-server audit passed329/329 rows across270 operations, with no HTTP500/schema failures; five503 configuration guards are intentional. [Item2 report](backend/V12_FLAGS_NOTES.md), [complete329-row table](backend/verification/audit-phase1-flags-final.md), [JSON](backend/verification/audit-phase1-flags-final.json). The full-suite plus audit phase gate remains due after all nine foundation items.

Phase1 item3 is complete: v13 contract/mocks first (86c01f9), migration32 on SQLite without reset and on PostgreSQL, source samples/baselines, within-response RSS duplicate/error metrics, durable admin incident inbox, idempotent acknowledgement/recovery/reopening, historical count backfill and retention. Impossible weather/prices are rejected before cache/history replacement; stale real data survives. SQLite186 tests passed across13 files; PostgreSQL88 passed across5 overlapping files; build/typecheck/format passed and210 error codes are localized. Both real-server audits passed332/332 across273 operations, with no HTTP500/schema failure; the qualified table includes `latestItemAt` in its newest-item column. No runtime source changed between audits. The latest captured monitor has6589 real samples,59 sources (36 OK,13 unobserved,4 paused,6 three-hour RSS silence warnings). The actual02:45 Tallinn scheduled JobRun succeeded in0.394s. These warnings do not establish that a feed is dead; no automatic removal or external notification occurred. [Item3 report](backend/V13_QUALITY_NOTES.md), [complete332-row table](backend/verification/audit-phase1-quality-qualified.md), [real state](backend/verification/v13-real-state.json). Next is item4, feedback submission/labelled classifier examples. Later phases and the six-hour soak remain pending.

## Decisions and constraints

Phase1 item4 is committed as48529e7. Item5 begins with CONTRACT.md v15 and exact six-endpoint fixtures first. Analytics stores only daily enum counters; account consent defaults off, anonymous batches explicitly assert first-party opt-in, and no new raw event/person/device history is retained. Data.analytics becomes the37th collection flag. Short-lived HMAC batch ledgers contain no subject identifiers. Export version15 adds only consent metadata as the51st group. Existing recommendation/engagement records are not repurposed as this feed.

Phase1 item3 is committed as ec19297. Item4 is complete: CONTRACT.md v14, exact fixtures and version14/50-group export first (d886bfe), then user/device reports, scoped history, admin-approved actual-article snapshots, idempotency, abuse limits and erasure/retention cascades. Migration33 works on both providers; real SQLite was upgraded without reset. Submitted comments never become training text; no model was retrained or deployed.

Item4 review found and fixed a transfer race: a delayed physical-device request could be authenticated under a new owner while carrying an old comment. The required captured `X-Hommik-Generation` is checked at the local view, agent request and transaction boundaries; late errors cannot erase new pairing state. Contract clarifications1b01db5/74b2619 preceded the guards. Accepted checks: SQLite130 passed/8 files, PostgreSQL64 passed/5 overlapping files, device46 passed/58 checked, typecheck/build/format passed,214 localized error codes. The accepted real audit passed337/337 across278 operations, with no HTTP500/schema failures. The two earlier complete audits and harness failures (test port, OpenAPI assertion/helper typing) remain preserved and clearly superseded. The audit added no production classifier example, acknowledged no real quality alert and sent no physical commands or delivery. [Item4 report](backend/V14_FEEDBACK_NOTES.md), [complete337-row table](backend/verification/audit-phase1-feedback-accepted.md). Next is item5, aggregate-only analytics.

Phase1 item2 is committed as f7f25d4. In item3, ordinary RSS repeats between fetches are explicitly excluded from the within-response duplicate metric. Missing history stays unobserved, optional/configuration blocks are paused, and on-demand/static sources are exempt from absence incidents. No new external source is required.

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
- Deploy an agent7.2.2 bundle together with the frontend owner's UI work before offering diagnostic sessions or feedback on physical displays. Add the composed-view generation header to screen reports. The operational protocol is tested without hardware; no remote screenshots or shell access were added. Review the v11-v14 admin, consent, broadcast, flag, source-quality, feedback and privacy UI handoffs.
- Review the six observed source-silence warnings against expected overnight publication patterns; they are operational threshold warnings, not evidence that these otherwise reachable feeds must be removed.

## Phase status

- Incident completion: done, fully qualified at b3771c2; report/evidence committed as559bbc2.
- Phase1 foundations: items1–4 done; items5–9 pending. Remaining order: aggregate analytics; templated email; full push preferences; experiments; release notes. The full-suite phase gate has not yet been reached.
- Phases 2-10: pending in the requested order.
- Phase 11: pending after features, including the actual six-hour soak, broader performance/security/restore checks and documentation.
- Backlog: pending after all phases. No speculative completion claims or placeholder implementations.
