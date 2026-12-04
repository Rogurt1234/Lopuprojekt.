# Real backend endpoint audit (frontend-demo-foundation-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 503 | 12 | — | — | 1276 | FAIL | FAIL · Real server; provenance checked in local database |
| GET /api/v1/health | 503 | 12 | — | — | 1214 | FAIL | FAIL |
| GET /health/ready | 503 | — | — | — | 3 | FAIL | FAIL |
| GET /api/v1/dashboard | 503 | — | — | — | 4 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/map/basemap | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 12 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 2 | pass | FAIL · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news/sources | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/cities | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/currency | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/nameday | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news/stories | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news/trending | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/calendar/today | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/push/key | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/auth/register | 503 | — | — | — | 33 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/auth/login | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/auth/me | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/preferences | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| PUT /api/v1/me/preferences | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/saved | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/saved | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/saved/missing | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/alerts | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/alerts | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/notifications | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| PATCH /api/v1/me/notifications/missing | 503 | — | — | — | 3 | pass | FAIL · Expected 404: no matching day-ahead notification available Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/alerts/missing | 503 | — | — | — | 4 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 3 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/portfolio | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| PUT /api/v1/me/portfolio/missing | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/portfolio/missing | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/stops | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/stops | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/stops/1627 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/history | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/history | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/history | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/news-filters | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/news-filters/missing | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/status | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 503 | — | — | — | 1 | FAIL | FAIL |
| GET /metrics | 403 | — | — | — | 2 | pass | FAIL · Unexpected server error: METRICS_FORBIDDEN. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers | 200 | 11 | — | true | 2327 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/natural | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/ships | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/cables | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/energy | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/countries/FI | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/countries/EE | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/status | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/roads | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/radar | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/nature | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/radar | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 7/113. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
