# Phase1.2 — server-side feature decisions

Implemented36 catalogued switches per deployment, organisation, user and device. An applicable global OFF is authoritative; narrower scopes otherwise take precedence. SHA-256 rollout uses authenticated identities and one shared anonymous cohort. An enabled rule does not bypass missing credentials, commercial-display approval, existing account permissions or provider errors.

CONTRACT.md v12 and complete36-key mock responses were committed before implementation in286f0d6/17e8115, with verified organisation/export and safety-policy clarifications in09a89dd/4fd3ee0. Migration31 adds internal verified membership and generation-bound device assignments. It was applied to the real SQLite database without reset and exercised on PostgreSQL. Organisation management remains a later phase.

Rules and verified subjects cache for20s with bounded database waits. Local mutations invalidate immediately; an expired cached enable never survives refresh failure. Live provider connections recheck every5s. Cached data, direct services, jobs, map availability and per-viewer SSE enforce the same policy. A stream subscriber keeps its own identity when another account publishes an event. Device feed fingerprints prevent an in-flight build from restoring disabled content. Smart-home OFF and acknowledgements remain possible for safety; new ON, temperature changes and refresh commands remain gated. Agent7.2.1 returns explicit policy errors while remaining online and avoids stale private fallback.

Privacy export is version12 with49 record families: requester-only organisation memberships and owned current-generation assignments join the existing47 groups. Unpairing removes an assignment. The new API responses reveal neither organisation identities nor credentials.

| Check                           | Result                                                             |
| ------------------------------- | ------------------------------------------------------------------ |
| SQLite targeted regression      | 143 passed,15 files                                                |
| PostgreSQL migration/regression | 63 passed,6 files                                                  |
| Device                          | 44 passed;57 files checked                                         |
| TypeScript, build, formatting   | Passed                                                             |
| Localization                    | 207 backend error codes covered                                    |
| Generated OpenAPI/curl examples | 270 documented operations                                          |
| Stable real-server audit        | 329/329 rows passed across270 operations;0 HTTP500/schema failures |

SQLite coverage includes resolver/rollout/corrupt-rule/outage cases, all three endpoints, organisation isolation, scoped export, curation/admin/jobs, smart-home admission/safety OFF, forecast automations, market licensing/cache provenance, AIS/SSE and device feeds. A local WebSocket server proves provider sockets stay disconnected while disabled, reconnect when enabled and close after a kill switch. These checks do not claim physical Pi, HA/Shelly or authenticated provider interoperability. PostgreSQL cases overlap SQLite and are not an additional distinct test count.

The audit includes expected authorization, missing-resource and optional-service configuration guards; five503s are deliberate, documented unconfigured email/push/OAuth paths. Its complete table is [audit-phase1-flags-final.md](verification/audit-phase1-flags-final.md), with structured data in [audit-phase1-flags-final.json](verification/audit-phase1-flags-final.json). A health probe confirmed real mode and HTTP200. No fixtures, mail, real push, relay commands or fleet broadcasts were sent. Only a temporary virtual audit device received scoped test messages/log requests.

Reproduce the item checks using `node scripts/test.mjs tests/v12-flags.test.ts tests/v12-live.test.ts tests/v12-rules.test.ts tests/v12-stream.test.ts tests/v11-admin.test.ts tests/v11-jobs.test.ts tests/v11-stream.test.ts tests/smart-home-api.test.ts tests/smart-home-provider.test.ts tests/smart-home-unit.test.ts tests/forecast-automation.test.ts tests/v10-market-policy.test.ts tests/v4-stream-ais.test.ts tests/v10-privacy.test.ts tests/v5-v7.test.ts` and `npm run audit:api -- --label=phase1-flags-final` against a real server. PostgreSQL used an isolated temporary database and the PostgreSQL migration tree. Full-suite phase acceptance remains due after all nine foundation items.
