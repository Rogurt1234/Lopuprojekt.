# Real backend endpoint audit (v3)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 38 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 13 | — | — | 14 | pass | pass |
| GET /api/v1/news/sources | 200 | 13 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-11-29T21:49:11.000Z | false | 445 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-11-29T21:49:11.000Z | false | 13 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-06 | false | 22 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-11-30T21:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-11-30T22:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-11-30T00:45:00.000Z | — | 17 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-11-27T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-11-27 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 9 | 2026-11-30 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 10 | 2026-11-29T21:14:23.000Z | false | 77 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 32 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-11-29T19:50:00.000Z | false | 17 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-11-30T13:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-11-30T00:00:00.000+02:00 | false | 18 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-11-27 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=USD&days=30 | 200 | 20 | 2026-11-27 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-11-30T11:00:00.000+02:00 | false | 12 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 19 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 109 | pass | pass |
| GET /api/v1/calendar/today | 200 | 9 | 2026-12-24 | false | 136 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 356 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 306 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/me/preferences | 200 | 13 | — | — | 6 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 13 | — | — | 9 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-11-29T21:49:11.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx2dt0pk004sigk8fgxfcz7q | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-11-29T22:07:23.056Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-11-29T22:07:23.056Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-11-29T22:07:23.101Z | — | 5 | pass | pass |
| PATCH /api/v1/me/notifications/cmx2e3mcd0001igfwdy8wdyth | 200 | — | 2026-11-29T22:07:23.101Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alerts/cmx2e3mb40010ig08z0eavdoc | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 3 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx2e3mdp0012ig08qqsh3bml | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx2e3mdp0012ig08qqsh3bml | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-06 | false | 103 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-11-29T22:07:23.326Z | — | 6 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-11-29T20:53:16.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-11-29T22:07:23.374Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-11-29T22:07:23.374Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx2e3mjy0016ig08y0uuo77b | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-11-29T22:06:26.830Z | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 13 | 2026-11-29T21:49:11.000Z | false | 68 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 8 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 21 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 10 | 2026-11-29T21:14:23.000Z | false | 216 | pass | pass |
| GET /api/v1/events/cmx2ajtok00z2ig0gr6djdteq/briefing?language=et | 200 | 5 | — | false | 79 | pass | pass |
| GET /api/v1/events/cmx2ajtok00z2ig0gr6djdteq/briefing?language=en | 200 | 5 | — | false | 71 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 43 | 2026-11-27T18:00:00.000Z | false | 176 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 119 | 2026-11-27T18:00:00.000Z | false | 174 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-11-27T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-11-27T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-11-27T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-11-27T14:30:00.000Z | false | 24 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1195 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 631 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 425 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-11-29T17:53:06.000Z | false | 135 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-11-27T14:30:00.000Z | false | 22 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-11-27T18:00:01.000Z | false | 31 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-11-27T18:00:01.000Z | false | 37 | pass | pass · Replay strictly after Last-Event-ID 1 |

Passed 82/82. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
