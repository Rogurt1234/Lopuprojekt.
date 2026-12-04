# Real backend endpoint audit (frontend-device-feed-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 0 | — | — | — | 17 | FAIL | FAIL · Real server; provenance checked in local database fetch failed |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 0/2. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
