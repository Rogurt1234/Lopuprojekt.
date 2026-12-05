# Complete interface bundle qualification

Contract34 and complete six-language/native/canonical/report fixtures were
committed e1282c2 and957fa31 before implementation. GET /api/v1/i18n/:lang now
returns813 keys per locale: core525, settings258, activity10 and search20.
The legacy catalogue also gains the complete key set. Content/user text keeps
its resource semantics; the bundle reads no saved preferences or private records.

Static copy uses stable identifiers in flattened keys. CI reports missing/blank
text, duplicate keys and common Unicode/ASCII-pipe damage. Bundle hashes cover
all six sorted catalogues. Current bundleVersion is
c24c9668e21a617caa7dac0118f7fd3bc9ce806dcfba521f37b50f14274d6af4.

Typed optional path schemas and validated path examples were added to the
registry so generated clients expose the actual six-language enum. Route
validation shares that same schema. The path controls canonical locale and
Content-Language; conflicting query selectors fail400. Native HTTP caches for
one hour; canonical HTTP uses private/no-store for account-timezone correctness.

Validation:

- SQLite317/3 files and PostgreSQL317/3 files pass, including full fixtures,
  hashes, mutable-response isolation, damage/missing/collision checks, existing
  presentation regressions, path enum/examples and OpenAPI coverage.
- SDK61/14 files pass, including an unsupported-path-language compile guard.
- Complete327-operation/21-event coverage, generated drift, typechecks and full
  backend formatting and backend/client builds pass.
- All12 actual real3001/demo3102 locale probes return200,813 keys, the expected
  source and hash; an additional Finnish canonical probe verifies locale/cache.

The first typecheck exposed the registry's missing params property; the initial
33-case HTTP runs passed but did not prove typing. The corrected317-case gates
and path schema tests are the accepted evidence. Logs use frontend-i18n prefixes.
The ignored live coverage report is copied to frontend-i18n-coverage-qualified.json.
The final combined HTTP matrix, real audit, complete suites and clean rehearsal
remain pending after image service and client-error intake.
