# Phase1.6 — localized email delivery and suppression

CONTRACT.md v16 and exact fixtures preceded implementation in66a37af. Migration35 was applied to real SQLite without reset and exercised on PostgreSQL. All account verification/reset, household invitation and notification/digest producers now use the shared SMTP interface with six et/en/ru text/HTML templates. The weekly-recap template accepts validated supplied text; its actual recap producer remains Phase4.7. No frontend or physical device was changed.

Settings synchronize digest/alert consent with existing preferences. Nontransactional messages include an opaque encrypted unsubscribe link; GET is read-only and token-only POST changes only its category. Provider one-click form bodies work without cookie authority. The production one-click header additionally requires operator confirmation of relay DKIM coverage. Hard bounces/complaints suppress even transactional mail; category opt-in cannot clear them. The signed private bounce adapter validates timestamp/body/signature and duplicate/conflicting event IDs. It does not accept unsigned vendor events or arbitrary recipient addresses.

Delivery records retain HMAC recipient/idempotency metadata rather than message bodies, subjects, action URLs, tokens or SMTP error contents. Short transactions/60s leases fence concurrent workers. Network attempts are bounded, abortable, retried once with backoff and protected by the existing integration flag/circuit breaker. Every attempt rechecks enabled owner, consent and suppression. SMTP acceptance means relay acceptance and cannot guarantee exactly-once inbox delivery after an ambiguous disconnect. Metadata/receipts expire after90/7days and suppression after13calendar months. Requester-linked data cascades on erasure; version16 portable export has54 groups and strips operational hashes/leases/receipts.

| Check                           | Accepted result                                                |
| ------------------------------- | -------------------------------------------------------------- |
| SQLite targeted regression      | 201 passed,16 files                                            |
| PostgreSQL migration/regression | 133 passed,13 overlapping files                                |
| TypeScript, build, formatting   | Passed                                                         |
| Localization                    | 222 backend error codes                                        |
| OpenAPI/curl generation         | 292 operations; form MIME and signed bounce headers documented |
| Real endpoint audit             | 351/351 passed; no HTTP500/schema failures                     |
| Source/licence/release probes   | 7 HTTP200 responses with recorded hashes                       |

The provider selections overlap. Tests cover every new endpoint's authorization, validation and success/error paths; all18 template/language combinations; escaping/action links; token tampering/expiry/mock-origin separation; read-only GET/idempotent form POST; preference synchronization; hard/soft/complaint processing; signature age/conflicts/replay; disabled accounts/kill switches; concurrent producer retries; safe cursor paging/stale cache; fixture exclusion; requester export/erasure and retention. The real in-process SMTP deadline test proves progressing sockets are aborted before accepting the delayed message. No actual recipient was contacted; provider tests otherwise use stubs. The unchanged device suite remains qualified by the preceding v15 checkpoint, with no new hardware claim.

| New endpoint                                    | HTTP | Items | Newest                   | Stale |  ms | Zod/result                          |
| ----------------------------------------------- | ---: | ----: | ------------------------ | ----- | --: | ----------------------------------- |
| GET /api/v1/me/email-settings                   |  200 |     — | —                        | false |  12 | pass                                |
| PUT /api/v1/me/email-settings                   |  200 |     — | —                        | false |  39 | pass                                |
| GET /api/v1/email/unsubscribe?token=[redacted]  |  200 |     — | —                        | false |   5 | pass; read only                     |
| POST /api/v1/email/unsubscribe?token=[redacted] |  200 |     — | —                        | false |  35 | pass; temporary audit owner         |
| POST /api/v1/email/bounces                      |  503 |     — | —                        | —     |   3 | pass; explicit missing-secret guard |
| GET /api/v1/admin/email/deliveries              |  200 |     0 | —                        | false |  16 | pass                                |
| GET /api/v1/admin/email/suppressions            |  200 |     1 | 2026-12-04T02:00:11.374Z | false |  19 | pass; temporary opt-out             |
| DELETE /api/v1/admin/email/suppressions/:id     |  204 |     — | —                        | —     |  15 | pass; missing id, idempotent        |

The full [351-row real audit table](verification/audit-phase1-email-qualified.md) and [JSON](verification/audit-phase1-email-qualified.json) cover every operation. Acceptance used the frozen compiled API on3002 with jobs disabled while the normal dev API on3001 remained real/ready with jobs enabled. The [state capture](verification/v16-real-state.json) confirms SMTP/bounce configuration absent and zero real deliveries, suppression rows, email settings and bounce receipts after audit cleanup. The temporary audit user's opt-out disappeared with its account; no real recipient was suppressed, delivery queued or fleet message sent.

Real retention startup runs succeeded, most recently03:50:56 Tallinn in1.260s in this capture. A later dev reload interrupted a run and left its15min lease; the actual04:00 cron callback correctly recorded LEASE_HELD instead of bypassing it. Expiry is04:07:05.956 Tallinn. No forced unlock or invented cron success is claimed. Observe the next eligible run during subsequent work. The retention logic and job entry pass both database test selections.

Earlier failed/superseded checks remain in [checksums/logs](verification/v16-checks.json). The first44-test run caught nested SQLite transaction reads, missing SMTP abort propagation, cursor validation being wrapped by cache fallback and a flag-test field mismatch. A67-test follow-up passed66 and found an outdated producer-argument assertion. Initial combined201/133-case runs were invalidated by an old export-version assertion and edits while a worker held the older template module; their10 failures are retained. The final201/133 runs and audit used unchanged source/test files. Temporary metadata scripts also exposed PowerShell quoting/duplicate-property errors; typecheck succeeded after correction.

[Seven source checks](verification/v16-email-sources.json) verify official Mailpit SMTP/Docker docs, pinned release, both software licences, Nodemailer SMTP and RFC8058. Mailpit is MIT; preserve notices when redistributing. Nodemailer is MIT-0; no mandatory attribution clause. A local-only optional Compose configuration is provided, but Docker/Mailpit itself was not launched. Production SMTP credentials, sender-domain authorization, relay terms/DKIM and a vendor-authenticating bounce adapter remain owner setup. SESSION_SECRET derives existing security tokens and these privacy HMAC/encryption keys; preserve it in backups and plan key rotation before changing it.

Reproduce SQLite with the16-file selection recorded in the accepted log and run `npm run audit:api -- --base=http://127.0.0.1:3002 --label=phase1-email-qualified` against a frozen real-mode build. API_EXAMPLES.md includes all eight curl examples. Full-suite phase acceptance still follows after foundation item9; frontend handoffs are in FRONTEND-TODO.md.
