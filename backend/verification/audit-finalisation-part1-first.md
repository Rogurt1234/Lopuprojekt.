# Real backend endpoint audit (finalisation-part1-first)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 503 | 12 | — | — | 1241 | FAIL | FAIL · Real server; provenance checked in local database |
| GET /api/v1/health | 503 | 12 | — | — | 1216 | FAIL | FAIL |
| GET /health/ready | 503 | — | — | — | 2505 | FAIL | FAIL |
| POST /api/v1/auth/register | 500 | — | — | — | 71333 | pass | FAIL · Unexpected server error: INTERNAL_ERROR. |
| POST /api/v1/auth/login | 503 | — | — | — | 14 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/dashboard | 503 | — | — | — | 4 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/map/basemap | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/style.json | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/world.pmtiles | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/tiles/0/0/0.mvt | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/nameday | 503 | — | — | — | 3 | pass | FAIL · Real mode must ignore the valid development clock. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/nameday | 503 | — | — | — | 15 | pass | FAIL · Real mode must ignore the invalid development clock. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 3 | pass | FAIL · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/cities | 503 | — | — | — | 2 | pass | FAIL · Real mode must ignore development scenario empty. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/cities | 503 | — | — | — | 2 | pass | FAIL · Real mode must ignore development scenario error-upstream. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/cities | 503 | — | — | — | 3 | pass | FAIL · Real mode must ignore development scenario invalid. Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/settings/schema | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/i18n/et | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news/sources | 503 | — | — | — | 8 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/cities | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/catalog/i18n?language=en | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/currency | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/nameday | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news/stories | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/news/trending | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/calendar/today | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/push/key | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/auth/me | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/client-errors | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/preferences | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| PUT /api/v1/me/preferences | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/saved | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/saved | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/saved/missing | 503 | — | — | — | 50 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/alerts | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/alerts | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/notifications | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| PATCH /api/v1/me/notifications/missing | 503 | — | — | — | 2 | pass | FAIL · Expected 404: no matching day-ahead notification available Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/alerts/missing | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 3 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/portfolio | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| PUT /api/v1/me/portfolio/missing | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/portfolio/missing | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/stops | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/stops | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/stops/1627 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/history | 503 | — | — | — | 3 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/history | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/history | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/me/news-filters | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| DELETE /api/v1/me/news-filters/missing | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/status | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 503 | — | — | — | 1 | FAIL | FAIL |
| GET /metrics | 403 | — | — | — | 1 | pass | FAIL · Unexpected server error: METRICS_FORBIDDEN. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/natural | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/ships | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/cables | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/energy | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/countries/FI | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/countries/EE | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/status | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/transport/roads | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/radar | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/nature | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/calendar/holidays?language=en | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/weather/radar | 503 | — | — | — | 1 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 2/123. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
