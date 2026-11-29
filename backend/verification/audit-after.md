# Real backend endpoint audit (after)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 223 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 13 | — | — | 14 | pass | pass |
| GET /api/v1/news/sources | 200 | 13 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-11-29T20:53:16.000Z | false | 366 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-11-29T20:53:16.000Z | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-05 | false | 443 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-11-29T21:45:00.000Z | false | 21 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-11-30T21:45:00.000Z | false | 14 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-11-29T01:30:00.000Z | — | 17 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 41 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-11-27T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-11-27 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-11-29 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 10 | 2026-11-29T20:16:24.000Z | false | 63 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 31 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-11-29T19:50:00.000Z | false | 15 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-11-29T15:00:00.000Z | false | 35 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-11-23T00:00:00.000+02:00 | false | 19 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-11-27 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=USD&days=30 | 200 | 20 | 2026-11-27 | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-11-30T11:00:00.000+02:00 | false | 143 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 20 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 19 | — | false | 146 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 128 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 345 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 292 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 13 | — | — | 8 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 13 | — | — | 13 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-11-29T20:53:16.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx2bozsf001tigm8gcc1l9uw | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-11-29T21:00:25.730Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-11-29T21:00:25.730Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-11-29T21:00:25.784Z | — | 6 | pass | pass |
| PATCH /api/v1/me/notifications/cmx2bpik70001igk0tbxdrgxv | 200 | — | 2026-11-29T21:00:25.784Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alerts/cmx2bpiiq0021igm8b14ddqe5 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| PUT /api/v1/me/portfolio/cmx2bpilh0023igm8i2u3eoaq | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx2bpilh0023igm8i2u3eoaq | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-05 | false | 80 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-11-29T21:00:25.972Z | — | 7 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-11-29T20:08:28.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-11-29T21:00:26.021Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-11-29T21:00:26.021Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx2bpiqt0027igm8key9va91 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-11-29T21:00:00.014Z | — | 14 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 13 | 2026-11-29T20:53:16.000Z | false | 55 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 18 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |

Passed 63/63. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
