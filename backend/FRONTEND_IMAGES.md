# Image API35 qualification

Contract35 and complete self-authored binary/JSON fixtures preceded the storage
and route implementation. All nine operations are active, with generated client
functions/hooks and WebP/AVIF binary typing. The full endpoint/curl reference is
[API_EXAMPLES.md](API_EXAMPLES.md); exact shapes are in [CONTRACT.md](../CONTRACT.md).

| Check                                                  | Result           | Evidence                                                              |
| ------------------------------------------------------ | ---------------- | --------------------------------------------------------------------- |
| SQLite integration/compatibility                       | 473/473,14 files | verification/frontend-images-compat-sqlite-publish.log                |
| PostgreSQL integration/compatibility                   | 473/473,14 files | verification/frontend-images-compat-postgres-publish.log              |
| Generated SDK runtime                                  | 63/63,15 files   | verification/frontend-images-sdk-tests-accepted.log                   |
| Full Pi agent regression                               | 84/84            | verification/frontend-images-device-full.log                          |
| Pi static checks                                       | 67 files         | verification/frontend-images-device-check.log                         |
| Actual real/demo images                                | 8/8              | verification/frontend-images-live-probe.json                          |
| Frozen compiled real API                               | 403/403          | [complete table](verification/audit-frontend-images-accepted-real.md) |
| Backend types/build, SDK types/build/drift, formatting | pass             | verification/frontend-images-\*.log                                   |

The real audit used a separate compiled server on3340 with scheduled jobs and
outbound email/push disabled. It exercised actual authenticated uploads, owner and
paired-device lists, sharing, both signed-link variants, WebP/AVIF bytes and deletion.
Its temporary account/assets were removed. The ordinary real server remained on3001.

Public sources use pinned public DNS through redirects, retries, bounded safe SVG
geometry expansion and a bounded6h cache, with at most7d stale real fallback.
Actual EE/US flag SVGs passed both formats on real3001/demo3102. Explicit mock
variants cannot become a real fallback. Original sourceUrl remains available for
publisher attribution. Private rasters normalize orientation/metadata to WebP,
are encrypted in the DB and require live owner-session or shared-device/generation
checks before and after rendering. Unsharing, updates, deletion and logout revoke
links. The Pi proxy does not store these private photos offline.

Default owner storage is100MiB/500 normalized assets with3MiB decoded uploads.
All five IMAGE\_\* settings are documented in `.env.example`. The upload parser is
authenticated/rate-limited before accepting its bounded base64 body. Ordinary JSON
retains64KiB. Storage deletion/export work while new uploads are disabled. Portable
export20 contains58 groups and includes only the owner's normalized image bytes.
The integration keyring must accompany database backups. Protected, integrity-checked
pre-migration real/demo backups are recorded in verification/frontend-images-pre-migration-backups.json.

The tests cover quotas under competing uploads, cache bounds under concurrent
variants, wrong owner/session/generation, post-render sharing changes, expiration,
deletion/logout, encryption rotation/tampering, real/mock separation, stale age,
camera orientation, format validation, pixel bombs, SVG active content and recursive
references. Earlier failed attempts are retained: a second connection inside a
SQLite write transaction, a missing test import, outdated count/type/version
assertions, duplicate parser-route registration, a missing request example, cache
trim races and initially unsupported safe local SVG references were corrected.
The first403-row audit passed402 because its dynamic i18n path had no response
lookup; the audit now resolves its registered schema and the complete retry passes.

`images.storage` and `images.display` expose these primitives. The complete `photos`
scene remains NOT_IMPLEMENTED. FRONTEND-TODO documents metadata/blurhash rendering,
explicit sharing, quota errors, generation headers and link renewal. No frontend
source was changed. The combined final scenario matrix/full suites/clean handoff
remain due after frontend error reporting.
