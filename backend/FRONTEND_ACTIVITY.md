# Account activity qualification

Contract/strict schemas/exact native, canonical and empty fixtures were committed
as af7e009 before the route was implemented. GET /api/v1/me/activity now merges
seven recorded histories with signed cursor pagination, a fixed upper time bound
and current household/device-generation access checks before and after the read.

The endpoint exposes summaries and typed resource targets only. It excludes
integration requests/results/errors, invite secrets/addresses, tracking codes,
notification data/body and calendar payloads. Existing market-notification
redaction is reused. Underlying automation home commands do not duplicate runs.
Payment, automatic parcel-movement and verified installation histories are
explicitly unavailable. No history is invented from the absence of records.

Validation:

- SQLite124/4 files and PostgreSQL124/4 files pass: eleven activity tests plus
  all113 settings checks. Tests cover tied timestamps across every source and
  composite calendar keys, caller/filter/expiry binding, access changing during
  a read, membership/generation changes, real-origin filtering, mock states,
  private-field exclusion and all six canonical locales.
- SDK58/12 files pass, including typed activity filters/cursors/cookie transport.
- Complete326-operation/21-event coverage and examples, generated drift,
  backend/client typechecks and backend build pass.
- Client build and corrected full backend formatting pass. The first format
  attempt's single OpenAPI-source indentation failure is retained.

The initial activity run failed only an expected-count assertion (33 versus32
seeded visible events); its log remains retained. Evidence uses the
frontend-activity prefix. The final Phase3 all-state HTTP matrix, real audit,
complete database suites and Phase4 clean rehearsal remain pending; the prior
390/390 real audit qualifies API31, not this new API32 route.

Follow-up during search qualification: PowerShell's ASCII input pipe had damaged
new activity/search copy while preserving JSON shape. The copy/fixtures were
restored from a UTF-8 file, and exact accented Estonian/Cyrillic assertions now
cover actual HTTP activity plus fixtures. The corrected activity passes in the
API33 SQLite143/6 feature run and PostgreSQL6,722/8 combined run. Earlier shape
checks alone did not establish translation correctness; their logs are retained.
