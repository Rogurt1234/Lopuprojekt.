# Real backend endpoint audit (phase1-analytics-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 33 | — | — | 125 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 33 | — | — | 86 | pass | pass |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 549 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 12 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 13 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 23 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 33 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 47 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 983 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 224 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 393 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 82 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 375 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 292 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 145 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 133 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 416 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 345 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T01:18:00.000Z | — | 14 | pass | pass |
| DELETE /api/v1/me/saved/cmx8av7fu002big1wbavxp2ph | 204 | — | — | — | 268 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T01:27:01.348Z | — | 323 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T01:27:01.348Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T01:27:01.650Z | false | 196 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8azrpu0001igqkcriva345 | 200 | — | 2026-12-04T01:27:01.650Z | — | 197 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8azrn7003oig001r2x13ko | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 54 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 29 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8aztx8003qig00avf913el | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8aztx8003qig00avf913el | 204 | — | — | — | 88 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 2383 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T01:27:09.291Z | — | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T01:11:50.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T01:27:10.500Z | — | 22 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T01:27:10.500Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8azyjn003wig0046hdftrd | 0 | — | — | — | 3 | FAIL | FAIL · fetch failed |
| GET /api/v1/admin/jobs | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/admin/status | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/admin/dead-letters | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /live | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /ready | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /metrics | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/admin/feeds | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/earthquakes | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/natural | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/disasters | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/wildfires | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/news-events | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/conflict | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/weather-alerts | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/ships | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/cables | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/energy | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/baltic/interconnectors | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/baltic/grid | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/baltic/incidents | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/baltic/ships | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/countries/FI | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/countries/EE | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/countries/UA/timeline | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/signals/central-banks | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/transport/status | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/transport/ferries | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/transport/airport?direction=departures | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/transport/airport?direction=arrivals | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/transport/roads | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/weather/radar | 0 | — | — | — | 3 | FAIL | FAIL · fetch failed |
| GET /api/v1/weather/nowcast | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/weather/nature | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/calendar/holidays?language=ru | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/signals/commodities | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/signals/predictions | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/signals/macro?region=ee | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/signals/macro?region=eu | 0 | — | — | — | 1 | FAIL | FAIL · fetch failed |
| GET /api/v1/timeline/summary?bucket=hour | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/timeline/summary?bucket=day | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| GET /api/v1/weather/radar | 0 | — | — | — | 2 | FAIL | FAIL · fetch failed |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 64/111. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
