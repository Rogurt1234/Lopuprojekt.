# Settings metadata qualification

Contract31 was committed before activation (3e5322d, f1e7284 and9dc2064).
GET /api/v1/settings/schema now describes16 sections and87 writable fields,
derived from the existing native input schemas and public defaults. It does not
read saved values or relax authorization on any writer. Every section reader
supports the owner session; device analytics uses shared account consent.

All labels/help and50 string enum choices have six translations. Stored content
language choices remain et/en/ru. Dynamic option bindings include native versus
canonical media, collection JSON Pointers, search and dependent filters. Signed
cursors bind caller/filter/snapshot and expire on the real security clock.

The five-minute server cache accepts only matching real/mock provenance and a
validated snapshot younger than24 hours. An upstream/database failure serves a
previous validated snapshot with stale=true, or503 when no valid snapshot exists.
The exact full native/canonical fixture is documentation/mock data only.

Validation:

- SQLite:113 tests across3 files, including schema/default coverage, all six
  locales, owner-session readers, pagination, private-value isolation, cache
  fallback/expiry and real-mode fixture rejection.
- PostgreSQL:112 tests across3 files before the additional pure owner-reader
  assertion; the runtime/cache/HTTP tests are included.
- API client:56 tests across11 files; generated325-operation/21-event coverage,
  drift check, backend/client typechecks and builds pass.
- Full backend formatting and six-language catalogue validation pass.

Evidence logs use the frontend-settings prefix under verification/. Earlier
failed attempts remain available and are not counted as passes. Full Phase3
database suites and the extended all-state matrix remain final phase gates.
The frozen compiled real-mode audit passes390/390 rows across325 operations
(audit-frontend-settings-qualified-real.json/.md). It ran with mock/demo disabled
and jobs disabled only on the separate audit instance, using existing real data.
Actual real3001/demo3102/frozen3340 settings probes each returned200 with16
sections/87 fields and the expected derived/mock source. The frozen audit
instance has been stopped; normal real/demo servers remain available.
