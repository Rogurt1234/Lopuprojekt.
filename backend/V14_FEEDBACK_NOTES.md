# Phase1.4 — feedback and reviewed classifier examples

Implemented user/device reports, requester-only history, admin-approved category/location corrections and a private paginated classifier dataset. The v14 contract and exact request/response/export fixtures preceded implementation in d886bfe. Generation-header safeguards were specified first in1b01db5/74b2619. Migration33 was applied to real SQLite without reset and exercised on PostgreSQL.

Known report items resolve to database records; no reported URL is fetched. Context/comments are bounded untrusted text. HMAC request namespaces and body hashes make concurrent retries idempotent and reject reused IDs with different content. Per-user/device-generation quotas allow20 reports/hour. Submission shares the account-access mutex with disable/session operations and conditionally locks current device ownership/generation.

Review found a transfer race in the initial new path. A delayed comment could arrive after its physical credential was paired to a new owner. Device feedback now requires `X-Hommik-Generation` from the form's composed view. The agent checks it after reading the body, captures it for the upstream request and ignores old responses that would erase newer pairing state. The API rejects a stale header before persistence and repeats the fence in its transaction. Agent7.2.2 proxies only its own screen and never fabricates offline submission success. It has not been installed on physical screens.

Only reviewed corrections become examples. Their title/summary/language come from the actual RSS article, with a content hash and article id; report comments never become training text. Changed or globally hidden snapshots are marked current:false. Real reads exclude fixture examples/articles. Approval requires a verified enabled admin, respects the news gate and audit-logs the transaction. Clearing is idempotent. This item does not retrain or deploy classifiers; the weekly loop remains Phase2.7.

Export is version14 with50 groups. The new requester-only classifierExamples group contains correction metadata without admin RSS snapshots, request keys or reporter identities. Account/article deletion and13-calendar-month report retention cascade examples. Unpairing clears the physical association and preserves the original owner's private report, with no transfer to a new owner.

| Check                           | Accepted result                                          |
| ------------------------------- | -------------------------------------------------------- |
| SQLite targeted regression      | 130 passed,8 files                                       |
| PostgreSQL migration/regression | 64 passed,5 overlapping files                            |
| Device                          | 46 passed;58 files checked                               |
| TypeScript, build, formatting   | Passed                                                   |
| Localization                    | 214 backend error codes covered                          |
| OpenAPI/curl generation         | 278 operations, including the required generation header |
| Real endpoint audit             | 337/337 rows passed;0 HTTP500/schema failures            |

Tests cover all five endpoint success/error/authorization paths, concurrent retries, body conflicts, all known item kinds, no external URL fetch, rate limits, requester/cursor isolation, disabled accounts, stale transfer generations, late agent responses, article/event relationship checks, correction provenance, changed/hidden snapshots, production fixture exclusion, explicit mock loading,50-group export and retention/account erasure. PostgreSQL overlaps SQLite; those counts are not distinct cases. No physical commands, actual mail/push, fleet broadcasts or production training labels were sent/created.

| New endpoint                          | HTTP | Items | Newest item timestamp    | Stale |  ms | Zod/result           |
| ------------------------------------- | ---: | ----: | ------------------------ | ----- | --: | -------------------- |
| POST /api/v1/me/feedback              |  201 |     — | 2026-12-04T01:06:57.116Z | false |  16 | pass                 |
| GET /api/v1/me/feedback               |  200 |     2 | 2026-12-04T01:06:57.116Z | false |   4 | pass                 |
| PUT /api/v1/admin/feedback/:id/label  |  200 |     — | —                        | false |  23 | pass; clear only     |
| GET /api/v1/admin/classifier-examples |  200 |     0 | —                        | false |  12 | pass                 |
| POST /api/v1/devices/:id/feedback     |  201 |     — | 2026-12-04T01:07:02.540Z | false |  15 | pass; virtual device |

The audit clears a temporary report's nonexistent label rather than adding production training data. Its reports disappear with the temporary audit owner. Five503 configuration guards and earlier documented ownership/missing-resource probes remain intentional. The complete [337-row accepted table](verification/audit-phase1-feedback-accepted.md) and [JSON](verification/audit-phase1-feedback-accepted.json) cover every operation. Earlier [pre-fence audit](verification/audit-phase1-feedback-final.md) and [post-fence audit](verification/audit-phase1-feedback-qualified.md) also passed337/337; the last reporting-only rerun counts the empty examples array as0.

Superseded checks remain preserved: the first isolated device test used a stale test port, corrected without weakening origin checks; a later test asserted against the OpenAPI generator function as an object, and its helper accepted an unnecessarily broad TypeScript unknown. Both harness errors were corrected before the accepted runs. The initial SQLite129/PostgreSQL63/device45 checks preceded the final fence/test additions; they are not final acceptance. Compressed accepted and superseded logs plus SHA-256 values are in [v14-checks.json](verification/v14-checks.json).

Reproduce the accepted SQLite selection with `node scripts/test.mjs tests/v14-feedback.test.ts tests/v10-privacy.test.ts tests/v11-admin.test.ts tests/v12-flags.test.ts tests/v13-quality-api.test.ts tests/api.test.ts tests/openapi.test.ts tests/v5-v7.test.ts`. Run `npm run audit:api -- --label=phase1-feedback-accepted` against the real server. Full-suite phase acceptance still follows after all nine foundation items; UI handoffs are in FRONTEND-TODO.md.
