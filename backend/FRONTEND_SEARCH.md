# Unified search qualification

Contract33 and exact native/canonical/empty/variant fixtures were committed as
06c96f2 before implementation. GET /api/v1/search preserves its original article
aliases and four groups and adds results.items/nextCursor with eight typed targets.
Its resultCursor is independent of canonical article cursor/pageSize controls.

Page/setting/command labels cover six locales. Settings derive from actual schema
metadata. Country names use the selected locale. Publisher/company/stop/private
text retains its source language. Night-schedule results are confirmation-only
intents and never execute a command. Private household text stays outside shared
catalogues; signed continuations bind caller/filter/locale/current selection and
membership, with access rechecked after loading. Selection/scan limits are explicit.

Validation:

- SQLite143/6 feature files plus6,579/2 scenario files pass.
- PostgreSQL6,722/8 corresponding files pass in one run.
- SDK60/13 files pass, including typed commands and independent cursors.
- Generated326 operations/21 events, examples and backend localization/typechecks
  pass. Final generated drift, build and formatting gates are recorded alongside
  the frontend-search-prefixed evidence.
- Backend/client builds, final generated drift and full backend formatting pass.
  Live read-only probes on real3001/demo3102 returned200, the expected source
  provenance, the real network-package setting and both night-schedule intents.

The first search run caught damaged non-ASCII text from a PowerShell-to-Node pipe.
Both new activity/search copy and fixtures were restored using a UTF-8 source
file. Exact Estonian/Cyrillic tests now supplement shape/key coverage. The failed
19-case run remains retained. Other verified behavior includes old search
regressions, no network requests, deep note matching, cross-user/anonymous
isolation, access changes during reads, expiry, provenance and six locales.

The final all-operation/all-state HTTP matrix, real audit, full database suites
and clean rehearsal remain pending after the remaining Phase3 support APIs.
