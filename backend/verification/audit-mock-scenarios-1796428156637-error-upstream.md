# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-error-upstream)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 57 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 170 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 160 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 205 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 341 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:54:11.518Z | false | 25 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:54:07.040Z | false | 27 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:53:55.355Z | false | 21 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:53:55.355Z | false | 13 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 14 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 45 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:53:51.080Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:53:55.355Z | false | 31 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 10 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:53:51.080Z | false | 46 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 41 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 45 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 123 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 142 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 136 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 434 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 360 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/auth/me | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/auth/me | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 25 | pass | pass |
| GET /api/v1/me/preferences | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/preferences | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 29 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:53:55.355Z | — | 8 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:54:23.794Z | — | 11 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:54:23.794Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:54:24.019Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9n4i360001igccor8av8qh | 200 | — | 2026-12-04T23:54:24.019Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9n4hwy07rbigpwlq7muybj | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9n4k9k07rdigpwjsvw85tq | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9n4k9k07rdigpwjsvw85tq | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 310 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 251 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 274 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:54:30.139Z | — | 15 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:53:51.080Z | false | 25 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:54:31.334Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:54:31.334Z | — | 6 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9n4nqe07rhigpwexokn8k3 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 4 | 2026-12-04T23:53:13.681Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/status | 200 | 4 | 2026-12-04T23:53:13.681Z | false | 16 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 40 | pass | pass |
| GET /metrics | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:54:08.926Z | true | 76 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 74 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 84 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 12 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 13 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 13 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 12 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:54:07.956Z | false | 8 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:54:07.125Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:54:07.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:54:07.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:54:07.125Z | false | 37 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:54:08.954Z | false | 48 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 44 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 61 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:53:55.355Z | false | 18 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/ferries | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:54:08.149Z | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/roads | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:45:00.000Z | false | 16 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:54:08.149Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:54:07.125Z | false | 10 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:54:07.125Z | false | 9 | pass | pass |
| GET /api/v1/signals/predictions | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:53:55.355Z | false | 15 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796428200/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:54:33.742Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:54:33.742Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:54:33.742Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9n4pla07s7igpwk6bqcnuu | 200 | — | 2026-12-04T23:54:33.742Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:54:35.014Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/notifications/cmx9n4qkm0003igccwv5mpm7o/read | 200 | — | 2026-12-04T23:54:35.014Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:54:35.014Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 144 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 12 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:54:36.806Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9n4rye07s9igpw47b051mu | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:54:38.009Z | — | 19 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:54:39.847Z | false | 35 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:54:40.453Z | false | 43 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/c1c07959-6cc2-4a51-b7b5-b7e7cb2b72c7 | 200 | 0 | 2026-12-04T23:54:40.442Z | false | 13 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/c1c07959-6cc2-4a51-b7b5-b7e7cb2b72c7 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly/c1c07959-6cc2-4a51-b7b5-b7e7cb2b72c7 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/actions/a566a5bd-c1b8-4bc1-8acb-fb5995be59b9 | 200 | — | 2026-12-04T23:54:39.847Z | false | 8 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/a566a5bd-c1b8-4bc1-8acb-fb5995be59b9 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/actions/a566a5bd-c1b8-4bc1-8acb-fb5995be59b9 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 35 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/c1c07959-6cc2-4a51-b7b5-b7e7cb2b72c7/switch | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/home | 200 | — | 2026-12-04T23:54:40.442Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/home | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/home | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/automations/audit-missing/override | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:54:45.866Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9n4svs07saigpwh1cj39mg/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/c1c07959-6cc2-4a51-b7b5-b7e7cb2b72c7 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:54:48.892Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:54:48.892Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj | 200 | 0 | 2026-12-04T23:54:48.892Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/households/cmx9n51a307scigpw2z5s31dj | 200 | — | 2026-12-04T23:54:48.892Z | false | 27 | pass | pass |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj/space | 200 | — | 2026-12-04T23:54:48.892Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj/space | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj/space | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj/invites | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9n51a307scigpw2z5s31dj/invites | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/invites | 202 | — | 2026-12-04T23:54:50.107Z | false | 25 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/lists | 201 | — | 2026-12-04T23:54:53.131Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9n51a307scigpw2z5s31dj/lists/cmx9n54ju07seigpwz20w1a60 | 200 | — | 2026-12-04T23:54:53.131Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/lists/cmx9n54ju07seigpwz20w1a60/items | 201 | — | 2026-12-04T23:54:54.349Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9n51a307scigpw2z5s31dj/lists/cmx9n54ju07seigpwz20w1a60/items/cmx9n55hp07sgigpwziwfe16i | 200 | — | 2026-12-04T23:54:54.349Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/notes | 201 | — | 2026-12-04T23:54:55.575Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9n51a307scigpw2z5s31dj/notes/cmx9n56fq07siigpw03r8l13x | 200 | — | 2026-12-04T23:54:55.575Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/reminders | 201 | — | 2026-12-04T23:54:56.800Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9n51a307scigpw2z5s31dj/reminders/cmx9n57ds07skigpwaerfsjbv | 200 | — | 2026-12-04T23:54:56.800Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9n51a307scigpw2z5s31dj/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:54:58.613Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9n51a307scigpw2z5s31dj/devices/cmx9n58s507sligpw1g2623m8 | 200 | — | 2026-12-04T23:54:48.892Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9n58s507sligpw1g2623m8/household | 200 | — | 2026-12-04T23:54:56.800Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9n58s507sligpw1g2623m8/household | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n58s507sligpw1g2623m8/household | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9n58s507sligpw1g2623m8/agenda | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9n58s507sligpw1g2623m8/agenda | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n58s507sligpw1g2623m8/agenda | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n58s507sligpw1g2623m8/household/actions | 200 | — | — | false | 43 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/devices/cmx9n58s507sligpw1g2623m8 | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:55:02.260Z | false | 31 | pass | pass |
| DELETE /api/v1/me/parcels/b4f27679-8090-4267-9212-bc0155cadb0d | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:55:03.472Z | false | 52 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 28 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/calendars/connections/36ab210d-c70a-4507-a069-86d2454f0ee6 | 200 | — | 2026-12-04T23:55:03.472Z | false | 23 | pass | pass |
| POST /api/v1/me/calendars/connections/36ab210d-c70a-4507-a069-86d2454f0ee6/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/36ab210d-c70a-4507-a069-86d2454f0ee6 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/lists/cmx9n54ju07seigpwz20w1a60/items/cmx9n55hp07sgigpwziwfe16i | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/lists/cmx9n54ju07seigpwz20w1a60 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/notes/cmx9n56fq07siigpw03r8l13x | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj/reminders/cmx9n57ds07skigpwaerfsjbv | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9n51a307scigpw2z5s31dj | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 96 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 94 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 163 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 92 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 77 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 75 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 74 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 77 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 79 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 79 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 143 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 144 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 133 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 15 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 23 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:55:15.399Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/14d1b284-829a-477d-9572-86d9417a1e37 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:55:17.215Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:55:17.215Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9n5n4v07thigpwr094welw/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 14 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n4fv107r9igpw70v8v75h | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n4fv107r9igpw70v8v75h | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n4fv107r9igpw70v8v75h | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-ac399ce7e3dc8c42004e | 200 | 1 | 2026-12-04T23:55:12.404Z | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-ac399ce7e3dc8c42004e | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-ac399ce7e3dc8c42004e | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/users/cmx9n5jf80004igcchj5tka03 | 200 | — | 2026-12-04T23:55:12.404Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx9n5jf80004igcchj5tka03 | 200 | — | 2026-12-04T23:55:12.404Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 38 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:53:13.681Z | false | 18 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:55:20.241Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 6 | 2026-12-04T23:55:20.251Z | false | 23 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9n4fv107r9igpw70v8v75h | 200 | 50 | 2026-12-04T23:55:20.327Z | false | 14 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9n4fv107r9igpw70v8v75h | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9n4fv107r9igpw70v8v75h | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 16 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:55:20.845Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 3 | 2026-12-04T23:53:06.974Z | false | 11 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:55:22.659Z | false | 19 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9n5rc207vsigpw1y1ybovm | 200 | — | 2026-12-04T23:55:22.659Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n5rc207vsigpw1y1ybovm/results | 200 | 0 | 2026-12-04T23:55:22.659Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n5rc207vsigpw1y1ybovm/results | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments/cmx9n5rc207vsigpw1y1ybovm/results | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/experiments/cmx9n5rc207vsigpw1y1ybovm/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/experiments | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/experiments | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/experiments/cmx9n5rc207vsigpw1y1ybovm/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:55:24.522Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/releases?version=0.0.0-audit.probec0381fda0fad1939 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/releases?version=0.0.0-audit.probec0381fda0fad1939 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/releases?version=0.0.0-audit.probec0381fda0fad1939 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/releases/cmx9n5t8907w3igpw4ixbibnc/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/translations | 200 | 0 | — | false | 28 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/narration | 200 | — | — | false | 35 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 7 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/coverage | 404 | — | — | — | 30 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 7 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/story-summary | 404 | — | — | — | 29 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 21 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:53:13.681Z | false | 34 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 5 | 2026-12-04T23:53:14.056Z | false | 29 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:55:29.342Z | false | 20 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/analytics-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/analytics-settings | 503 | — | — | — | 486 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/analytics-settings | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/analytics/events | 202 | — | — | false | 24 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/feedback | 201 | — | 2026-12-04T23:55:30.548Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/feature-flags | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/feature-flags | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/feature-flags | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9n4fv107r9igpw70v8v75h&paired=true&online=true | 200 | 1 | 2026-12-04T23:55:31.147Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9n4fv107r9igpw70v8v75h&paired=true&online=true | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9n4fv107r9igpw70v8v75h&paired=true&online=true | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea | 200 | — | 2026-12-04T23:55:31.147Z | false | 21 | pass | pass |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:55:31.793Z | false | 135 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9n5ydt07x6igpww26qeyc7 | 200 | — | 2026-12-04T23:55:31.793Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n5pxp07vjigpwnne6giea | 200 | 1 | 2026-12-04T23:55:31.793Z | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n5pxp07vjigpwnne6giea | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n5pxp07vjigpwnne6giea | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9n5ydt07x6igpww26qeyc7 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:55:33.567Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:55:33.567Z | false | 15 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/broadcasts | 200 | 1 | 2026-12-04T23:55:33.567Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/broadcasts | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/broadcasts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9n5zr307xkigpwzbygzcyf | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9n5jfe0005igccca6790f3 | 200 | — | 2026-12-04T23:55:34.781Z | false | 24 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:55:34.781Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9n5jfe0005igccca6790f3 | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:55:30.548Z | false | 18 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9n5jfi0007igccpw4tyi16 | 200 | — | 2026-12-04T23:55:12.415Z | false | 16 | pass | pass |
| GET /api/v1/me/devices/cmx9n5pxp07vjigpwnne6giea/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9n5pxp07vjigpwnne6giea/log-consents | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices/cmx9n5pxp07vjigpwnne6giea/log-consents | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/devices/cmx9n5pxp07vjigpwnne6giea/log-consents | 201 | — | 2026-12-04T23:55:36.593Z | false | 12 | pass | pass |
| POST /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 202 | — | 2026-12-04T23:55:37.207Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 200 | 1 | 2026-12-04T23:55:37.207Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 200 | 1 | 2026-12-04T23:55:37.207Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/log-requests | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n5pxp07vjigpwnne6giea/log-requests/cmx9n62k707ygigpwuyf1y02q/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests/cmx9n62k707ygigpwuyf1y02q | 200 | 1 | 2026-12-04T23:55:37.207Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests/cmx9n62k707ygigpwuyf1y02q | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9n5pxp07vjigpwnne6giea/log-requests/cmx9n62k707ygigpwuyf1y02q | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/devices/cmx9n5pxp07vjigpwnne6giea/log-consents/cmx9n623507ycigpw0r5hr36u | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 31 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 48 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 59 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 33 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 504 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 483 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 445 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 10 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:55:49.003Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/status | 200 | — | 2026-12-04T23:55:49.003Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/status | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/status | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:55:49.003Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/devices/cmx9n6bnu07yxigpwninriln2 | 200 | — | 2026-12-04T23:55:49.003Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/display-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/display-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/devices/cmx9n6bnu07yxigpwninriln2/display-settings | 200 | 11 | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/feed | 200 | 87 | 2026-12-04T23:55:51.464Z | false | 618 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/feed | 503 | — | — | — | 567 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/feed | 503 | — | — | — | 214 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n6bnu07yxigpwninriln2/events | 202 | — | — | — | 96 | pass | pass |
| POST /api/v1/devices/cmx9n6bnu07yxigpwninriln2/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:55:53.464Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n6bnu07yxigpwninriln2/actions | 201 | — | 2026-12-04T23:55:54.078Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/actions | 200 | 1 | 2026-12-04T23:55:54.078Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/actions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/actions | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9n6bnu07yxigpwninriln2/actions/cmx9n6fku07z5igpwoe184llo/ack | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/update?version=7.0.0&channel=stable | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9n6bnu07yxigpwninriln2/update?version=7.0.0&channel=stable | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 9 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 10 | pass | pass · Unchanged active state. |
| GET /api/v1/s/YXekSSSydcgC | 302 | — | — | — | 18 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 54 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 50 | pass | pass · Selected error-upstream state; native response. |
| DELETE /api/v1/me/devices/cmx9n6bnu07yxigpwninriln2 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 20 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 416 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 412 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 488 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 7 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 754 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:54:08.954Z | false | 37 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events | 503 | — | — | — | 36 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 32 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 503 | — | — | — | 43 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 36 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:53:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:53:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 115 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 104 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 125 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 48 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 20 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 43 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 47 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:33:55.355Z | false | 43 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 13 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 8 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 14 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 7 | pass | pass · Validated explicit JSON stream error before SSE headers. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
