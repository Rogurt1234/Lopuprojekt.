# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-error-not-configured)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 77 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 19 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /health/ready | 200 | — | — | — | 58 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 598 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 348 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 406 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 497 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:56:30.031Z | false | 32 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:56:25.807Z | false | 22 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 12 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:56:11.533Z | false | 20 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:56:11.533Z | false | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 20 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 53 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 41 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 48 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 35 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 47 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 40 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:56:06.736Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:56:11.533Z | false | 26 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 11 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:56:06.736Z | false | 40 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 37 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 128 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 128 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 126 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 369 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 351 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/auth/me | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 22 | pass | pass |
| GET /api/v1/me/preferences | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/preferences | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:56:11.533Z | — | 5 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:56:44.593Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:56:44.593Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:56:44.762Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9n7ioq0001igwoc1dt3ku7 | 200 | — | 2026-12-04T23:56:44.762Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9n7ik10af3igpwd8g53xki | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9n7kwa0af5igpwdyiyvswo | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9n7kwa0af5igpwdyiyvswo | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 185 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 131 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 157 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:56:50.650Z | — | 9 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:56:06.736Z | false | 21 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 30 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:56:51.859Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:56:51.859Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9n7o5u0af9igpwsn0wktvy | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 6 | 2026-12-04T23:55:29.370Z | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/status | 200 | 6 | 2026-12-04T23:55:29.370Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 32 | pass | pass |
| GET /metrics | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:56:27.591Z | true | 65 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 61 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 62 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 7 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 9 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 7 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 7 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:56:26.814Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:56:26.001Z | false | 5 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:56:26.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:56:26.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:56:26.001Z | false | 27 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:56:27.612Z | false | 37 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 46 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:56:11.533Z | false | 16 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/ferries | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:56:26.982Z | false | 5 | pass | pass |
| GET /api/v1/transport/roads | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/roads | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:56:26.982Z | false | 9 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:56:26.001Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:56:26.001Z | false | 4 | pass | pass |
| GET /api/v1/signals/predictions | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:56:11.533Z | false | 12 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 3 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796428200/0/0/0.png | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:56:53.785Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:56:53.785Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:56:53.785Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9n7pnc0afzigpwlr9nx9ye | 200 | — | 2026-12-04T23:56:53.785Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:56:55.042Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/notifications/cmx9n7qma0003igwo1gnxfk9c/read | 200 | — | 2026-12-04T23:56:55.042Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:56:55.042Z | false | 14 | pass | pass · Replay strictly after Last-Event-ID 211 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 8 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:56:56.828Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9n7rzw0ag1igpwmz1weh9n | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:56:58.035Z | — | 23 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:56:59.872Z | false | 40 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:57:00.475Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/f4713605-d6eb-423f-8a81-2043a353d754 | 200 | 0 | 2026-12-04T23:57:00.466Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/f4713605-d6eb-423f-8a81-2043a353d754 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/shelly/f4713605-d6eb-423f-8a81-2043a353d754 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/actions/f18ebc94-d7b3-41ea-b7f0-197bbe00cd04 | 200 | — | 2026-12-04T23:56:59.872Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/f18ebc94-d7b3-41ea-b7f0-197bbe00cd04 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/actions/f18ebc94-d7b3-41ea-b7f0-197bbe00cd04 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/f4713605-d6eb-423f-8a81-2043a353d754/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/home | 200 | — | 2026-12-04T23:57:00.466Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/home | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/home | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:57:05.883Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9n7sxf0ag2igpw2sicfyzz/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/f4713605-d6eb-423f-8a81-2043a353d754 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:57:08.927Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:57:08.927Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf | 200 | 0 | 2026-12-04T23:57:08.927Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf | 200 | — | 2026-12-04T23:57:08.927Z | false | 27 | pass | pass |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/space | 200 | — | 2026-12-04T23:57:08.927Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/space | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/space | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/invites | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/invites | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/invites | 202 | — | 2026-12-04T23:57:10.138Z | false | 13 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/lists | 201 | — | 2026-12-04T23:57:13.183Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/lists/cmx9n84m70ag6igpwr6nwkczs | 200 | — | 2026-12-04T23:57:13.183Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/lists/cmx9n84m70ag6igpwr6nwkczs/items | 201 | — | 2026-12-04T23:57:14.401Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/lists/cmx9n84m70ag6igpwr6nwkczs/items/cmx9n85k00ag8igpw1qx7sy7l | 200 | — | 2026-12-04T23:57:14.401Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/notes | 201 | — | 2026-12-04T23:57:15.620Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/notes/cmx9n86hw0agaigpwb8qydqdt | 200 | — | 2026-12-04T23:57:15.620Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/reminders | 201 | — | 2026-12-04T23:57:16.836Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/reminders/cmx9n87fn0agcigpwn9r1pu8m | 200 | — | 2026-12-04T23:57:16.836Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:57:18.650Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/devices/cmx9n88u10agdigpwi19dcbjg | 200 | — | 2026-12-04T23:57:08.927Z | false | 43 | pass | pass |
| GET /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/household | 200 | — | 2026-12-04T23:57:16.836Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/household | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/household | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/agenda | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/agenda | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n88u10agdigpwi19dcbjg/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/devices/cmx9n88u10agdigpwi19dcbjg | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:57:22.290Z | false | 28 | pass | pass |
| DELETE /api/v1/me/parcels/7f3945ac-1ec0-4557-a5bb-57d5b3435605 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:57:23.496Z | false | 53 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 30 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/calendars/connections/d3824d54-9650-46e0-8850-10b0b5299c78 | 200 | — | 2026-12-04T23:57:23.496Z | false | 30 | pass | pass |
| POST /api/v1/me/calendars/connections/d3824d54-9650-46e0-8850-10b0b5299c78/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d3824d54-9650-46e0-8850-10b0b5299c78 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/lists/cmx9n84m70ag6igpwr6nwkczs/items/cmx9n85k00ag8igpw1qx7sy7l | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/lists/cmx9n84m70ag6igpwr6nwkczs | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/notes/cmx9n86hw0agaigpwb8qydqdt | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf/reminders/cmx9n87fn0agcigpwn9r1pu8m | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9n81bz0ag4igpw7qe4qwjf | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 67 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 66 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 70 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 71 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 83 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 84 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 74 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 74 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 78 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 146 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 129 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 140 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 10 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 19 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 39 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:57:35.218Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/3ea8598f-a0e3-4e6a-881c-cfa6bdca0102 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:57:37.023Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:57:37.023Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9n8n0f0ah9igpwankfybma/label | 200 | — | — | false | 17 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n7gg40af1igpwtlpq5as0 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n7gg40af1igpwtlpq5as0 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n7gg40af1igpwtlpq5as0 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-9cdfe437b4fcd1f78370 | 200 | 1 | 2026-12-04T23:57:32.211Z | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-9cdfe437b4fcd1f78370 | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-9cdfe437b4fcd1f78370 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/admin/users/cmx9n8jar0004igwor857nf68 | 200 | — | 2026-12-04T23:57:32.211Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx9n8jar0004igwor857nf68 | 200 | — | 2026-12-04T23:57:32.211Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 42 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 23 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:55:29.370Z | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:57:40.060Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 8 | 2026-12-04T23:57:40.068Z | false | 19 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9n7gg40af1igpwtlpq5as0 | 200 | 50 | 2026-12-04T23:57:40.136Z | false | 14 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9n7gg40af1igpwtlpq5as0 | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9n7gg40af1igpwtlpq5as0 | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:57:40.655Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 4 | 2026-12-04T23:55:22.659Z | false | 11 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:57:42.495Z | false | 17 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9n8r8f0ajkigpw40m6wax5 | 200 | — | 2026-12-04T23:57:42.495Z | false | 18 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n8r8f0ajkigpw40m6wax5/results | 200 | 0 | 2026-12-04T23:57:42.495Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n8r8f0ajkigpw40m6wax5/results | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/experiments/cmx9n8r8f0ajkigpw40m6wax5/results | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/experiments/cmx9n8r8f0ajkigpw40m6wax5/events | 202 | — | — | false | 10 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/experiments | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/experiments/cmx9n8r8f0ajkigpw40m6wax5/events | 202 | — | — | false | 13 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:57:44.334Z | false | 20 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/releases?version=0.0.0-audit.probea810453b01716e7f | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/releases?version=0.0.0-audit.probea810453b01716e7f | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/releases?version=0.0.0-audit.probea810453b01716e7f | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/releases/cmx9n8t3k0ajvigpw17v1j21l/seen | 404 | — | — | — | 9 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/translations | 200 | 0 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/narration | 200 | — | — | false | 24 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/coverage | 404 | — | — | — | 18 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/story-summary | 404 | — | — | — | 19 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 11 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:55:29.370Z | false | 21 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 7 | 2026-12-04T23:55:29.869Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:57:49.137Z | false | 15 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/analytics-settings | 503 | — | — | — | 373 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/analytics-settings | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/feedback | 201 | — | 2026-12-04T23:57:50.337Z | false | 13 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/feature-flags | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/feature-flags | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9n7gg40af1igpwtlpq5as0&paired=true&online=true | 200 | 1 | 2026-12-04T23:57:50.938Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9n7gg40af1igpwtlpq5as0&paired=true&online=true | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9n7gg40af1igpwtlpq5as0&paired=true&online=true | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf | 200 | — | 2026-12-04T23:57:50.938Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:57:51.553Z | false | 18 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9n8y810akyigpwuc1qwpp1 | 200 | — | 2026-12-04T23:57:51.553Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n8ptb0ajbigpw8v69vemf | 200 | 1 | 2026-12-04T23:57:51.553Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n8ptb0ajbigpw8v69vemf | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n8ptb0ajbigpw8v69vemf | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9n8y810akyigpwuc1qwpp1 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:57:53.381Z | false | 19 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:57:53.381Z | false | 11 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/broadcasts | 200 | 1 | 2026-12-04T23:57:53.381Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/broadcasts | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/broadcasts | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9n8zms0alcigpw1mwhcct2 | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9n8jaw0005igwoksendp18 | 200 | — | 2026-12-04T23:57:54.595Z | false | 19 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:57:54.595Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9n8jaw0005igwoksendp18 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:57:50.337Z | false | 18 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9n8jb20007igwob366djg3 | 200 | — | 2026-12-04T23:57:32.222Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9n8ptb0ajbigpw8v69vemf/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9n8ptb0ajbigpw8v69vemf/log-consents | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/devices/cmx9n8ptb0ajbigpw8v69vemf/log-consents | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/devices/cmx9n8ptb0ajbigpw8v69vemf/log-consents | 201 | — | 2026-12-04T23:57:56.414Z | false | 12 | pass | pass |
| POST /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 202 | — | 2026-12-04T23:57:57.036Z | false | 32 | pass | pass |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 200 | 1 | 2026-12-04T23:57:57.036Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 200 | 1 | 2026-12-04T23:57:57.036Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests/cmx9n92gb0am8igpwgbfabope/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests/cmx9n92gb0am8igpwgbfabope | 200 | 1 | 2026-12-04T23:57:57.036Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests/cmx9n92gb0am8igpwgbfabope | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9n8ptb0ajbigpw8v69vemf/log-requests/cmx9n92gb0am8igpwgbfabope | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/devices/cmx9n8ptb0ajbigpw8v69vemf/log-consents/cmx9n91z20am4igpw3jnpds38 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 28 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 46 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 17 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 37 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 397 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 438 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 399 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:58:08.633Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/status | 200 | — | 2026-12-04T23:58:08.633Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/status | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/status | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:58:08.633Z | false | 8 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/devices/cmx9n9beh0ampigpwwzefokph | 200 | — | 2026-12-04T23:58:08.633Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/display-settings | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/display-settings | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/devices/cmx9n9beh0ampigpwwzefokph/display-settings | 200 | 11 | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/feed | 200 | 87 | 2026-12-04T23:58:11.098Z | false | 667 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/feed | 503 | — | — | — | 674 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/feed | 503 | — | — | — | 224 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n9beh0ampigpwwzefokph/events | 202 | — | — | — | 84 | pass | pass |
| POST /api/v1/devices/cmx9n9beh0ampigpwwzefokph/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:58:13.268Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n9beh0ampigpwwzefokph/actions | 201 | — | 2026-12-04T23:58:13.871Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/actions | 200 | 1 | 2026-12-04T23:58:13.871Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/actions | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/actions | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9n9beh0ampigpwwzefokph/actions/cmx9n9ffy0amxigpw48a4ytkf/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/update?version=7.0.0&channel=stable | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9n9beh0ampigpwwzefokph/update?version=7.0.0&channel=stable | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 10 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 14 | pass | pass · Unchanged active state. |
| GET /api/v1/s/7frEcTZLwmwz | 302 | — | — | — | 19 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 43 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 40 | pass | pass · Selected error-not-configured state; native response. |
| DELETE /api/v1/me/devices/cmx9n9beh0ampigpwwzefokph | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 296 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 303 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 339 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 386 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:56:27.612Z | false | 19 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 21 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:56:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:56:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 69 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 56 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 55 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 24 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:36:11.533Z | false | 21 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 10 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 6 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 10 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 5 | pass | pass · Validated explicit JSON stream error before SSE headers. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
