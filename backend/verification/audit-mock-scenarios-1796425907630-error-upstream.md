# Isolated mock backend endpoint audit (mock-scenarios-1796425907630-error-upstream)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 49 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 317 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 144 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 201 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 1 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 286 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:16:18.545Z | false | 13 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:16:23.269Z | false | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:16:07.259Z | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:16:07.259Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 26 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:16:04.034Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:16:07.259Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:16:04.034Z | false | 30 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 101 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 93 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 109 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 313 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 277 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/auth/me | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 17 | pass | pass |
| GET /api/v1/me/preferences | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/preferences | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 27 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:16:07.259Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:16:28.808Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:16:28.808Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:16:28.990Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9lrqnx0001ig74ao4wzufr | 200 | — | 2026-12-04T23:16:28.990Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9lrqiv07rbig98a30x8xx8 | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9lrsuy07rdig98zh7ltqqh | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9lrsuy07rdig98zh7ltqqh | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 159 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 117 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 131 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:16:34.873Z | — | 9 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:16:04.034Z | false | 15 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:16:36.077Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:16:36.077Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9lrw4t07rhig98nopkghet | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 4 | 2026-12-04T23:15:29.705Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/status | 200 | 4 | 2026-12-04T23:15:29.705Z | false | 15 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:16:16.631Z | true | 58 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 56 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 62 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 8 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 7 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:16:16.085Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:16:15.536Z | false | 5 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:16:15.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:16:15.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:16:15.536Z | false | 32 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:16:16.650Z | false | 37 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:16:07.259Z | false | 18 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/ferries | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:16:16.210Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/roads | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:15:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:16:16.210Z | false | 9 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:16:15.536Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:16:15.536Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:16:07.259Z | false | 12 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 3 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796425800/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:16:38.035Z | — | 11 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:16:38.035Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:16:38.035Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9lrxn707s7ig98fblqgt0k | 200 | — | 2026-12-04T23:16:38.035Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:16:39.294Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/notifications/cmx9lrym60003ig748kidrevo/read | 200 | — | 2026-12-04T23:16:39.294Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:16:39.294Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 144 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 9 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:16:41.072Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9lrzzk07s9ig98ejlh7ra2 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:16:42.290Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:16:44.117Z | false | 36 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:16:44.718Z | false | 28 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/475fcc38-8904-439e-a401-078eee589afb | 200 | 0 | 2026-12-04T23:16:44.711Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/475fcc38-8904-439e-a401-078eee589afb | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly/475fcc38-8904-439e-a401-078eee589afb | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/actions/888dfb7e-8c2f-4cf4-a6c9-042b25cb0449 | 200 | — | 2026-12-04T23:16:44.117Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/888dfb7e-8c2f-4cf4-a6c9-042b25cb0449 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/actions/888dfb7e-8c2f-4cf4-a6c9-042b25cb0449 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/475fcc38-8904-439e-a401-078eee589afb/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9ls0xe07saig981vlzggdn/home | 200 | — | 2026-12-04T23:16:44.711Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9ls0xe07saig981vlzggdn/home | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ls0xe07saig981vlzggdn/home | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ls0xe07saig981vlzggdn/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9ls0xe07saig981vlzggdn/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:16:50.143Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9ls0xe07saig981vlzggdn/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9ls0xe07saig981vlzggdn/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/475fcc38-8904-439e-a401-078eee589afb | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:16:53.194Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:16:53.194Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh | 200 | 0 | 2026-12-04T23:16:53.194Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/households/cmx9ls9ca07scig98yr0kabzh | 200 | — | 2026-12-04T23:16:53.194Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh/space | 200 | — | 2026-12-04T23:16:53.194Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh/space | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh/space | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh/invites | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9ls9ca07scig98yr0kabzh/invites | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/invites | 202 | — | 2026-12-04T23:16:54.410Z | false | 19 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/lists | 201 | — | 2026-12-04T23:16:57.440Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9ls9ca07scig98yr0kabzh/lists/cmx9lscm807seig98hdkpz944 | 200 | — | 2026-12-04T23:16:57.440Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/lists/cmx9lscm807seig98hdkpz944/items | 201 | — | 2026-12-04T23:16:58.656Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9ls9ca07scig98yr0kabzh/lists/cmx9lscm807seig98hdkpz944/items/cmx9lsdjz07sgig98rr1rjx30 | 200 | — | 2026-12-04T23:16:58.656Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/notes | 201 | — | 2026-12-04T23:16:59.869Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9ls9ca07scig98yr0kabzh/notes/cmx9lsehp07siig983ifz4yk9 | 200 | — | 2026-12-04T23:16:59.869Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/reminders | 201 | — | 2026-12-04T23:17:01.078Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9ls9ca07scig98yr0kabzh/reminders/cmx9lsffa07skig98fnc9cn79 | 200 | — | 2026-12-04T23:17:01.078Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9ls9ca07scig98yr0kabzh/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:17:02.892Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmx9ls9ca07scig98yr0kabzh/devices/cmx9lsgtn07slig98smd0ep55 | 200 | — | 2026-12-04T23:16:53.194Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9lsgtn07slig98smd0ep55/household | 200 | — | 2026-12-04T23:17:01.078Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9lsgtn07slig98smd0ep55/household | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsgtn07slig98smd0ep55/household | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9lsgtn07slig98smd0ep55/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lsgtn07slig98smd0ep55/agenda | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsgtn07slig98smd0ep55/agenda | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsgtn07slig98smd0ep55/household/actions | 200 | — | — | false | 33 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/devices/cmx9lsgtn07slig98smd0ep55 | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:17:06.516Z | false | 32 | pass | pass |
| DELETE /api/v1/me/parcels/ade8f16f-1435-40ae-bd10-0c7a0d1a2e49 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:17:07.719Z | false | 63 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 32 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/calendars/connections/45abe881-32a5-4a42-9134-355662e2653d | 200 | — | 2026-12-04T23:17:07.719Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/45abe881-32a5-4a42-9134-355662e2653d/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/45abe881-32a5-4a42-9134-355662e2653d | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/lists/cmx9lscm807seig98hdkpz944/items/cmx9lsdjz07sgig98rr1rjx30 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/lists/cmx9lscm807seig98hdkpz944 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/notes/cmx9lsehp07siig983ifz4yk9 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh/reminders/cmx9lsffa07skig98fnc9cn79 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9ls9ca07scig98yr0kabzh | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 74 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 70 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 71 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 74 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 76 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 73 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 74 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 77 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 74 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 72 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 76 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 130 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 130 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 128 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 10 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 29 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 33 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:17:19.402Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/7f3cdf09-6a5c-476c-ba4d-d4ed9b9379d1 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:17:21.233Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:17:21.233Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9lsuz407thig98ji8shhg0/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 14 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lroe207r9ig98vvnez27b | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lroe207r9ig98vvnez27b | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lroe207r9ig98vvnez27b | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-e46492b55bb19675b09b | 200 | 1 | 2026-12-04T23:17:16.406Z | false | 18 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-e46492b55bb19675b09b | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-e46492b55bb19675b09b | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/users/cmx9lsr920004ig743tjs8v4k | 200 | — | 2026-12-04T23:17:16.406Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/users/cmx9lsr920004ig743tjs8v4k | 200 | — | 2026-12-04T23:17:16.406Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 38 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 17 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:15:29.705Z | false | 14 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:17:24.260Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 6 | 2026-12-04T23:17:24.270Z | false | 21 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lroe207r9ig98vvnez27b | 200 | 50 | 2026-12-04T23:17:24.336Z | false | 17 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9lroe207r9ig98vvnez27b | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lroe207r9ig98vvnez27b | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:17:24.857Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 3 | 2026-12-04T23:15:23.037Z | false | 12 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:17:26.680Z | false | 21 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9lsz6g07vsig980bca6cty | 200 | — | 2026-12-04T23:17:26.680Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lsz6g07vsig980bca6cty/results | 200 | 0 | 2026-12-04T23:17:26.680Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lsz6g07vsig980bca6cty/results | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments/cmx9lsz6g07vsig980bca6cty/results | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/experiments/cmx9lsz6g07vsig980bca6cty/events | 202 | — | — | false | 10 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/experiments | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/experiments/cmx9lsz6g07vsig980bca6cty/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:17:28.536Z | false | 20 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/releases?version=0.0.0-audit.probeb9baee9fdfd70141 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/releases?version=0.0.0-audit.probeb9baee9fdfd70141 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/releases?version=0.0.0-audit.probeb9baee9fdfd70141 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/releases/cmx9lt11v07w3ig98fpguf4wq/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/translations | 200 | 0 | — | false | 21 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/narration | 200 | — | — | false | 25 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/coverage | 404 | — | — | — | 19 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/story-summary | 404 | — | — | — | 21 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 11 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:15:29.705Z | false | 22 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 5 | 2026-12-04T23:15:30.045Z | false | 25 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:17:33.348Z | false | 22 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/analytics-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/analytics-settings | 503 | — | — | — | 350 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/analytics-settings | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/feedback | 201 | — | 2026-12-04T23:17:34.553Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/feature-flags | 200 | 49 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/feature-flags | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/feature-flags | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lroe207r9ig98vvnez27b&paired=true&online=true | 200 | 1 | 2026-12-04T23:17:35.163Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lroe207r9ig98vvnez27b&paired=true&online=true | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9lroe207r9ig98vvnez27b&paired=true&online=true | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl | 200 | — | 2026-12-04T23:17:35.163Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:17:35.769Z | false | 16 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9lt66x07x6ig98ojcup06d | 200 | — | 2026-12-04T23:17:35.769Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lsxrt07vjig982sjfjycl | 200 | 1 | 2026-12-04T23:17:35.769Z | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lsxrt07vjig982sjfjycl | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lsxrt07vjig982sjfjycl | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9lt66x07x6ig98ojcup06d | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:17:37.576Z | false | 18 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:17:37.576Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/broadcasts | 200 | 1 | 2026-12-04T23:17:37.576Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/broadcasts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/broadcasts | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9lt7l307xkig98xkl1am78 | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9lsr980005ig747daiye1c | 200 | — | 2026-12-04T23:17:38.782Z | false | 20 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:17:38.782Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9lsr980005ig747daiye1c | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:17:34.553Z | false | 18 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9lsr9c0007ig74i5mvrny0 | 200 | — | 2026-12-04T23:17:16.416Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9lsxrt07vjig982sjfjycl/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9lsxrt07vjig982sjfjycl/log-consents | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices/cmx9lsxrt07vjig982sjfjycl/log-consents | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/devices/cmx9lsxrt07vjig982sjfjycl/log-consents | 201 | — | 2026-12-04T23:17:40.591Z | false | 13 | pass | pass |
| POST /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 202 | — | 2026-12-04T23:17:41.204Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 200 | 1 | 2026-12-04T23:17:41.204Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 200 | 1 | 2026-12-04T23:17:41.204Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/log-requests | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9lsxrt07vjig982sjfjycl/log-requests/cmx9ltadv07ygig981sdt2w50/result | 200 | — | — | false | 14 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests/cmx9ltadv07ygig981sdt2w50 | 200 | 1 | 2026-12-04T23:17:41.204Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests/cmx9ltadv07ygig981sdt2w50 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9lsxrt07vjig982sjfjycl/log-requests/cmx9ltadv07ygig981sdt2w50 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/devices/cmx9lsxrt07vjig982sjfjycl/log-consents/cmx9lt9wv07ycig98wmo9ekrn | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 34 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 52 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 42 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 35 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 408 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 377 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 565 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:17:52.922Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/status | 200 | — | 2026-12-04T23:17:52.922Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/status | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/status | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:17:52.922Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/devices/cmx9ltjfe07yxig98lx6bzauc | 200 | — | 2026-12-04T23:17:52.922Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/display-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/display-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/display-settings | 200 | 11 | — | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/feed | 200 | 87 | 2026-12-04T23:17:55.374Z | false | 586 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/feed | 503 | — | — | — | 553 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/feed | 503 | — | — | — | 213 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/events | 202 | — | — | — | 102 | pass | pass |
| POST /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:17:57.324Z | false | 10 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/actions | 201 | — | 2026-12-04T23:17:57.937Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/actions | 200 | 1 | 2026-12-04T23:17:57.937Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/actions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/actions | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/actions/cmx9ltnap07z5ig988iusq9qa/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/update?version=7.0.0&channel=stable | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ltjfe07yxig98lx6bzauc/update?version=7.0.0&channel=stable | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 12 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:12:04.882Z | — | 10 | pass | pass · Unchanged active state. |
| GET /api/v1/s/2w6h9ebV7BWn | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 53 | pass | pass · Selected error-upstream state; native response. |
| DELETE /api/v1/me/devices/cmx9ltjfe07yxig98lx6bzauc | 204 | — | — | — | 37 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 301 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 365 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 462 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:16:16.650Z | false | 25 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:16:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:16:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 60 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 58 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 75 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 25 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:56:07.259Z | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 10 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 6 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:12:04.144Z | false | 10 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 5 | pass | pass · Validated explicit JSON stream error before SSE headers. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
