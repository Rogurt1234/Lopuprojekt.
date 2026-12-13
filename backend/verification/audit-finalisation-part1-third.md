# Real backend endpoint audit (finalisation-part1-third)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 374 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 965 | pass | pass |
| GET /health/ready | 200 | — | — | — | 239 | pass | pass |
| POST /api/v1/auth/register | 0 | — | — | — | 120009 | FAIL | FAIL · The operation was aborted due to timeout |
| POST /api/v1/auth/login | 503 | — | — | — | 5 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| GET /api/v1/dashboard | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/basemap | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/style.json | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/world.pmtiles | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/map/tiles/0/0/0.mvt | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/nameday | 401 | — | — | — | 2 | pass | FAIL · Real mode must ignore the valid development clock. Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/nameday | 401 | — | — | — | 2 | pass | FAIL · Real mode must ignore the invalid development clock. Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 1 | pass | FAIL · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/cities | 401 | — | — | — | 2 | pass | FAIL · Real mode must ignore development scenario empty. Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/cities | 401 | — | — | — | 2 | pass | FAIL · Real mode must ignore development scenario error-upstream. Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/cities | 401 | — | — | — | 2 | pass | FAIL · Real mode must ignore development scenario invalid. Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/capabilities?pageSize=200 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/settings/schema | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/i18n/et | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/news/sources | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/cities | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/catalog/i18n?language=en | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/news?limit=20 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/news?sort=latest&limit=20 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/weather?city=tallinn | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/electricity?day=today | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/electricity?day=tomorrow | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/electricity/window?hours=3 | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/search?q=apple | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/markets/AAPL?range=1M | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/currency | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/nameday | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/news/stories | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/news/trending | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/search?q=Eesti | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/electricity/appliances | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/electricity/stats?period=week | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/stops?q=Estonia | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/departures?stopId=1627 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/calendar/today | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/push/key | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/auth/me | 503 | — | — | — | 2 | pass | FAIL · Unexpected server error: SERVICE_STARTING. |
| POST /api/v1/client-errors | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/admin/client-errors | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/activity?limit=20 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/preferences | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| PUT /api/v1/me/preferences | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/saved | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/saved | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/saved/missing | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/alerts | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/alerts | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/notifications | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| PATCH /api/v1/me/notifications/missing | 401 | — | — | — | 2 | pass | FAIL · Expected 404: no matching day-ahead notification available Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/alerts/missing | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/push-subscriptions | 401 | — | — | — | 2 | pass | FAIL · Expected PUSH_DISABLED: outbound push is intentionally unconfigured Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/push-subscriptions/audit-none | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/portfolio | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/portfolio | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| PUT /api/v1/me/portfolio/missing | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/portfolio/missing | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/stops | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/stops | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/stops/1627 | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/digest/today | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/history | 401 | — | — | — | 4 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/history | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/recommendations | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/history | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| POST /api/v1/me/news-filters | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/me/news-filters | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| DELETE /api/v1/me/news-filters/missing | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/admin/jobs | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/admin/status | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/admin/dead-letters | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 503 | — | — | — | 2 | FAIL | FAIL |
| GET /metrics | 403 | — | — | — | 2 | pass | FAIL · Unexpected server error: METRICS_FORBIDDEN. |
| GET /api/v1/admin/feeds | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/earthquakes | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/natural | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/disasters | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/wildfires | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/news-events | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/conflict | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/weather-alerts | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/ships | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/cables | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/energy | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/baltic/interconnectors | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/baltic/grid | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/baltic/incidents | 401 | — | — | — | 1 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/baltic/ships | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/countries/FI | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/countries/EE | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/countries/UA/timeline | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/signals/central-banks | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/status | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/ferries | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/airport?direction=departures | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/airport?direction=arrivals | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/transport/roads | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/weather/radar | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/weather/nowcast | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/weather/nature | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/calendar/holidays?language=en | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/signals/commodities | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/signals/predictions | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/signals/macro?region=ee | 401 | — | — | — | 3 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/signals/macro?region=eu | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/timeline/summary?bucket=hour | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/timeline/summary?bucket=day | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| GET /api/v1/weather/radar | 401 | — | — | — | 2 | pass | FAIL · Unexpected server error: AUTH_REQUIRED. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 4/123. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
