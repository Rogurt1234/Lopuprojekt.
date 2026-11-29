# Real backend endpoint audit (before)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 36 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/news/sources | 200 | 13 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-11-29T20:23:22.000Z | false | 16 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | — | 2026-12-05 | false | 433 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-11-29T21:45:00.000Z | false | 19 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-11-30T21:45:00.000Z | false | 13 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-11-29T01:30:00.000Z | — | 14 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 31 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-11-27T14:30:00.000Z | false | 91 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-11-27 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | — | 2026-11-29 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 15 | 2026-11-29T20:01:04.000Z | false | 77 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 28 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-11-29T19:50:00.000Z | false | 10 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-11-29T20:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-11-23T00:00:00.000+02:00 | false | 16 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-11-27 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=USD&days=30 | 200 | 20 | 2026-11-27 | false | 70 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-11-30T11:00:00.000+02:00 | false | 148 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 885 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 21 | — | false | 109 | pass | pass |
| GET /api/v1/calendar/today | 200 | — | 2026-12-24 | false | 120 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 321 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 280 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/me/preferences | 200 | 13 | — | — | 5 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 13 | — | — | 9 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-11-29T20:23:22.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx2ajsbs008sig0gd0d6hnpx | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-11-29T20:28:09.563Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | — | 2026-11-29T20:28:09.563Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-11-29T20:28:09.618Z | — | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx2ak0lu0001ig1k67cl59k0 | 200 | — | 2026-11-29T20:28:09.618Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alerts/cmx2ak0ka010mig0g4g67i44x | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 3 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx2ak0n1010oig0gsumrxx6t | 200 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx2ak0n1010oig0gsumrxx6t | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/digest/today | 200 | 5 | 2026-12-05 | false | 87 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-11-29T20:28:09.808Z | — | 6 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-11-29T20:20:21.000Z | false | 14 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 5 | — | — | 5 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 8 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 16 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |

Passed 58/58. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
