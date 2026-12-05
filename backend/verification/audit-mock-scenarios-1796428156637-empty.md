# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-empty)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 65 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 14 | pass | pass |
| GET /api/v1/health | 200 | 12 | — | — | 10 | pass | pass · Selected empty state; native response. |
| GET /health/ready | 200 | — | — | — | 40 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 566 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 169 | pass | pass · Selected empty state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:49:48.933Z | false | 358 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:49:49.125Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 346 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:49:40.362Z | false | 14 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-04T23:49:40.362Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-04T23:49:40.362Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:49:35.570Z | false | 21 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-04T23:49:35.570Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-04T23:49:35.570Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:49:49.881Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:49:49.896Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:49:49.914Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:49:24.193Z | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?limit=20 | 200 | 0 | 2026-12-04T23:49:20.171Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:49:24.193Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | 2026-12-04T23:49:20.171Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 0 | — | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=today | 200 | 0 | 2026-12-04T23:49:21.589Z | false | 36 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | — | false | 24 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | 2026-12-04T23:49:21.629Z | false | 32 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-04T23:49:50.273Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | 2026-12-04T23:49:22.171Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-04T23:49:50.334Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:49:20.132Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:49:20.132Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:49:20.132Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:49:24.193Z | false | 28 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:49:24.193Z | false | 24 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:49:24.193Z | false | 34 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 10 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-04T23:49:50.531Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:49:20.132Z | false | 50 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 0 | — | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 0 | 2026-12-04T23:49:50.625Z | false | 32 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-04T23:49:50.663Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:49:21.589Z | false | 45 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-04T23:49:50.913Z | false | 48 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T23:49:51.029Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | 2026-12-04T23:49:36.802Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | 2026-12-04T23:49:21.545Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 147 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 130 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 142 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-04T23:49:51.540Z | false | 4 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 413 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 374 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-04T23:49:52.544Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 23 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-04T23:49:52.600Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 37 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:49:24.193Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 200 | 0 | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/saved | 200 | 0 | 2026-12-04T23:49:53.401Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:49:54.574Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:49:54.574Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:49:54.574Z | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:49:54.574Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:49:54.813Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-04T23:49:54.995Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9myqd90001igp4ht0xqpbb | 200 | — | 2026-12-04T23:49:54.813Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9myq6m02frigpwvcq937s1 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/portfolio | 200 | 0 | 2026-12-04T23:49:57.682Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9mysj702ftigpwey985dan | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9mysj702ftigpwey985dan | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| GET /api/v1/me/stops | 200 | 0 | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/stops | 200 | 0 | 2026-12-04T23:49:59.459Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 466 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 95 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 252 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:50:00.994Z | — | 28 | pass | pass |
| GET /api/v1/me/history | 200 | 0 | — | — | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/history | 200 | 0 | 2026-12-04T23:50:01.085Z | false | 38 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:49:20.132Z | false | 51 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 0 | — | false | 41 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/recommendations | 200 | 0 | 2026-12-04T23:50:01.237Z | false | 46 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:50:02.205Z | — | 17 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:50:02.205Z | — | 7 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:50:02.205Z | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:50:02.205Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9myw2l02fxigpwiwd8sh9n | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/jobs | 200 | 0 | 2026-12-04T23:50:02.860Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/status | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/status | 200 | 0 | 2026-12-04T23:50:02.923Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 16 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 0 | 2026-12-04T23:50:02.974Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 64 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:49:38.079Z | true | 118 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 0 | — | true | 105 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feeds | 200 | 0 | 2026-12-04T23:50:03.369Z | true | 94 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/layers | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers | 200 | 0 | 2026-12-04T23:50:03.403Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 24 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 14 | pass | pass |
| GET /api/v1/layers/natural | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/natural | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 13 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/disasters | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 15 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/wildfires | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/news-events | 200 | 0 | 2026-12-04T23:49:38.220Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 16 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/conflict | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 13 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:49:36.594Z | false | 11 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/ships | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/cables | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/energy | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:49:35.859Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:49:35.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 0 | 2026-12-04T23:49:36.207Z | false | 65 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:49:35.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:49:35.000Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:49:35.000Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 25 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 0 | — | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/incidents | 200 | 0 | 2026-12-04T23:50:04.216Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/ships | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 57 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 36 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T23:49:35.859Z | false | 186 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:49:38.079Z | false | 69 | pass | pass |
| GET /api/v1/countries/EE | 200 | 0 | 2026-12-04T23:49:35.859Z | false | 76 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-04T23:49:35.859Z | false | 151 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:49:24.193Z | false | 26 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-04T23:49:24.193Z | false | 26 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-04T23:49:24.193Z | false | 34 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 16 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:49:36.802Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 15 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:49:36.802Z | false | 13 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:49:36.802Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:49:36.802Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:40:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:40:00.000Z | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:40:00.000Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:45:00.000Z | false | 22 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T23:49:36.906Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:49:36.802Z | false | 25 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:49:36.802Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:49:36.802Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:49:35.859Z | false | 12 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/commodities | 200 | 0 | 2026-12-04T23:49:36.163Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:49:35.859Z | false | 9 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:49:35.859Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:49:35.859Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:49:36.133Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:49:36.148Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:49:24.193Z | false | 21 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:49:38.220Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:40:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:40:00.000Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:40:00.000Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796427600/0/0/0.png | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:50:05.787Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:50:05.787Z | false | 7 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alert-rules | 200 | 0 | 2026-12-04T23:50:05.819Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:50:05.787Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9myyu302gnigpw9sngpefm | 200 | — | 2026-12-04T23:50:05.787Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:50:07.087Z | false | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-04T23:50:07.160Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/notifications/cmx9myzu70003igp4nws5rzxt/read | 200 | — | 2026-12-04T23:50:07.087Z | — | 29 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:50:07.087Z | false | 48 | pass | pass · Replay strictly after Last-Event-ID 8 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 32 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:50:08.811Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9mz16302gpigpwj2gq5qzy | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:50:10.025Z | — | 34 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-04T23:50:11.291Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:50:11.329Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-04T23:50:11.374Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-04T23:50:11.408Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-04T23:50:11.444Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-04T23:50:11.480Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-04T23:50:11.529Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:50:11.873Z | false | 68 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:50:12.458Z | false | 42 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/2b4918ac-7e3d-4675-92f8-80696922acab | 200 | 0 | 2026-12-04T23:50:12.446Z | false | 11 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/2b4918ac-7e3d-4675-92f8-80696922acab | 200 | 0 | 2026-12-04T23:50:12.446Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly/2b4918ac-7e3d-4675-92f8-80696922acab | 200 | 0 | 2026-12-04T23:50:12.446Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/actions/dd74f666-4991-404e-a3dd-a805be6ad3ec | 200 | — | 2026-12-04T23:50:11.873Z | false | 9 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/dd74f666-4991-404e-a3dd-a805be6ad3ec | 200 | — | 2026-12-04T23:50:11.873Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/actions/dd74f666-4991-404e-a3dd-a805be6ad3ec | 200 | — | 2026-12-04T23:50:11.873Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/2b4918ac-7e3d-4675-92f8-80696922acab/switch | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 9 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/home | 200 | — | 2026-12-04T23:50:12.446Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/home | 200 | — | 2026-12-04T23:50:12.446Z | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/home | 200 | 2 | 2026-12-04T23:50:12.446Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/home/actions | 409 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:50:17.896Z | false | 20 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9mz23t02gqigpwdu7htf4o/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/2b4918ac-7e3d-4675-92f8-80696922acab | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:50:20.927Z | false | 28 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:50:20.927Z | false | 10 | pass | pass |
| GET /api/v1/me/households | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/households | 200 | 0 | 2026-12-04T23:50:20.969Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi | 200 | 0 | 2026-12-04T23:50:20.927Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi | 200 | 0 | 2026-12-04T23:50:20.927Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi | 200 | 1 | 2026-12-04T23:50:20.927Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/households/cmx9mzain02gsigpwrfa3aesi | 200 | — | 2026-12-04T23:50:20.927Z | false | 40 | pass | pass |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi/space | 200 | — | 2026-12-04T23:50:20.927Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi/space | 200 | — | 2026-12-04T23:50:20.927Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi/space | 200 | 0 | 2026-12-04T23:50:20.927Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi/invites | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi/invites | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9mzain02gsigpwrfa3aesi/invites | 200 | 0 | 2026-12-04T23:50:21.636Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/invites | 202 | — | 2026-12-04T23:50:22.143Z | false | 25 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/lists | 201 | — | 2026-12-04T23:50:25.171Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9mzain02gsigpwrfa3aesi/lists/cmx9mzdsi02guigpw6297nkk7 | 200 | — | 2026-12-04T23:50:25.171Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/lists/cmx9mzdsi02guigpw6297nkk7/items | 201 | — | 2026-12-04T23:50:26.378Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9mzain02gsigpwrfa3aesi/lists/cmx9mzdsi02guigpw6297nkk7/items/cmx9mzeq102gwigpwdre36kuf | 200 | — | 2026-12-04T23:50:26.378Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/notes | 201 | — | 2026-12-04T23:50:27.585Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9mzain02gsigpwrfa3aesi/notes/cmx9mzfnl02gyigpwqsmmwkgv | 200 | — | 2026-12-04T23:50:27.585Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/reminders | 201 | — | 2026-12-04T23:50:28.798Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9mzain02gsigpwrfa3aesi/reminders/cmx9mzgla02h0igpwgufeiood | 200 | — | 2026-12-04T23:50:28.798Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9mzain02gsigpwrfa3aesi/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:50:30.620Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9mzain02gsigpwrfa3aesi/devices/cmx9mzhzv02h1igpwavwity3w | 200 | — | 2026-12-04T23:50:20.927Z | false | 47 | pass | pass |
| GET /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/household | 200 | — | 2026-12-04T23:50:28.798Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/household | 200 | — | 2026-12-04T23:50:28.798Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/household | 200 | 1 | 2026-12-04T23:50:28.798Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/agenda | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/agenda | 200 | 0 | 2026-12-04T23:50:32.569Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzhzv02h1igpwavwity3w/household/actions | 200 | — | — | false | 34 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/devices/cmx9mzhzv02h1igpwavwity3w | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-04T23:50:33.678Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-04T23:50:33.698Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:50:34.251Z | false | 31 | pass | pass |
| DELETE /api/v1/me/parcels/12bc06e9-360d-42c4-b795-a7bab8633443 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-04T23:50:34.888Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-04T23:50:34.925Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:50:35.471Z | false | 74 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 32 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-04T23:50:35.545Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/calendars/connections/2c6b8816-5823-491b-b5d9-ac5329ff5b08 | 200 | — | 2026-12-04T23:50:35.471Z | false | 24 | pass | pass |
| POST /api/v1/me/calendars/connections/2c6b8816-5823-491b-b5d9-ac5329ff5b08/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/2c6b8816-5823-491b-b5d9-ac5329ff5b08 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/lists/cmx9mzdsi02guigpw6297nkk7/items/cmx9mzeq102gwigpwdre36kuf | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/lists/cmx9mzdsi02guigpw6297nkk7 | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/notes/cmx9mzfnl02gyigpwqsmmwkgv | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi/reminders/cmx9mzgla02h0igpwgufeiood | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9mzain02gsigpwrfa3aesi | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 103 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | — | false | 94 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-04T23:49:36.753Z | false | 99 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-04T23:50:43.079Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 89 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 82 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | 2026-12-04T23:49:36.753Z | false | 86 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 83 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | 2026-12-04T23:49:36.753Z | false | 87 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 90 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | 2026-12-04T23:49:36.753Z | false | 89 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 235 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 190 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-04T23:49:36.753Z | false | 218 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-04T23:50:44.560Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-04T23:50:44.583Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-04T23:50:44.681Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-04T23:50:35.461Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-04T23:50:44.724Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 18 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/analytics | 200 | 0 | 2026-12-04T23:50:45.846Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-04T23:50:45.915Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-04T23:50:45.941Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-04T23:50:46.470Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-04T23:50:47.081Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | 2026-12-04T23:50:48.248Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:50:47.643Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 0 | 2026-12-04T23:50:48.294Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/6420df0d-222d-45f1-88f2-3282056bdd36 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:50:49.461Z | false | 16 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:50:49.461Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feedback | 200 | 0 | 2026-12-04T23:50:49.484Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9mzwj902hxigpwncj9qgf8/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 18 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9myo4k02fpigpwncyr61hw | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9myo4k02fpigpwncyr61hw | 200 | — | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9myo4k02fpigpwncyr61hw | 200 | — | 2026-12-04T23:50:35.461Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-b1eebf6c1ee081307053 | 200 | 1 | 2026-12-04T23:50:44.641Z | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b1eebf6c1ee081307053 | 200 | 1 | 2026-12-04T23:50:44.641Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-b1eebf6c1ee081307053 | 200 | 1 | 2026-12-04T23:50:44.641Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/users/cmx9mzstc0004igp43ibq1vx6 | 200 | — | 2026-12-04T23:50:44.641Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx9mzstc0004igp43ibq1vx6 | 200 | — | 2026-12-04T23:50:44.641Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-04T23:50:51.354Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 40 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 14 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 0 | 2026-12-04T23:50:51.939Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:50:52.510Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-04T23:50:52.522Z | false | 26 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 0 | — | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-requests | 200 | 0 | 2026-12-04T23:50:52.593Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9myo4k02fpigpwncyr61hw | 200 | 50 | 2026-12-04T23:50:52.603Z | false | 17 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9myo4k02fpigpwncyr61hw | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9myo4k02fpigpwncyr61hw | 200 | 0 | 2026-12-04T23:50:52.638Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-04T23:50:52.674Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:50:53.113Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:49:38.039Z | false | 17 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:49:38.039Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:49:38.039Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:50:54.931Z | false | 22 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9n00r702k8igpw2d0w08hn | 200 | — | 2026-12-04T23:50:54.931Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n00r702k8igpw2d0w08hn/results | 200 | 0 | 2026-12-04T23:50:54.931Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n00r702k8igpw2d0w08hn/results | 200 | 0 | 2026-12-04T23:50:54.931Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments/cmx9n00r702k8igpw2d0w08hn/results | 200 | 0 | 2026-12-04T23:50:54.931Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-04T23:50:55.636Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/experiments/cmx9n00r702k8igpw2d0w08hn/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/experiments | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/experiments | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/experiments | 200 | 0 | 2026-12-04T23:50:56.176Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/experiments/cmx9n00r702k8igpw2d0w08hn/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | 2026-12-04T23:50:56.757Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:50:56.778Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/releases?version=0.0.0-audit.probe196abed7d0b59a03 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/releases?version=0.0.0-audit.probe196abed7d0b59a03 | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/releases?version=0.0.0-audit.probe196abed7d0b59a03 | 200 | 0 | 2026-12-04T23:50:57.398Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/releases/cmx9n02m902kjigpwsv9nt96y/seen | 404 | — | — | — | 17 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/translations | 200 | 0 | — | false | 27 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 21 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:49:38.079Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:49:38.079Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/narration | 200 | — | — | false | 28 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/coverage | 404 | — | — | — | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 8 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/story-summary | 404 | — | — | — | 29 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 20 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:51:00.999Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 42 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:51:01.077Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 24 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | 2026-12-04T23:51:01.136Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:51:01.580Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/analytics-settings | 200 | — | — | false | 366 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/analytics-settings | 200 | — | 2026-12-04T23:50:45.213Z | false | 24 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/feedback | 201 | — | 2026-12-04T23:51:02.787Z | false | 13 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/feature-flags | 200 | 49 | 2026-12-04T23:50:55.606Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9myo4k02fpigpwncyr61hw&paired=true&online=true | 200 | 1 | 2026-12-04T23:51:03.396Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9myo4k02fpigpwncyr61hw&paired=true&online=true | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9myo4k02fpigpwncyr61hw&paired=true&online=true | 200 | 0 | 2026-12-04T23:51:03.443Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf | 200 | — | 2026-12-04T23:51:03.396Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf | 200 | — | 2026-12-04T23:51:03.396Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf | 200 | — | 2026-12-04T23:51:03.396Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:51:04.016Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9n07rk02lmigpwjnhxwzy2 | 200 | — | 2026-12-04T23:51:04.016Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9mzzcp02jzigpwb5347duf | 200 | 1 | 2026-12-04T23:51:04.016Z | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9mzzcp02jzigpwb5347duf | 200 | 1 | 2026-12-04T23:51:04.016Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9mzzcp02jzigpwb5347duf | 200 | 1 | 2026-12-04T23:51:04.016Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9n07rk02lmigpwjnhxwzy2 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:51:05.848Z | false | 19 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:51:05.848Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 0 | 2026-12-04T23:51:05.898Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/broadcasts | 200 | 1 | 2026-12-04T23:51:05.848Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/broadcasts | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/broadcasts | 200 | 0 | 2026-12-04T23:51:05.929Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9n096f02m0igpw0xb03o1k | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9mzstj0005igp4zbfqlvus | 200 | — | 2026-12-04T23:51:07.078Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:51:07.078Z | false | 16 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 0 | — | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 0 | 2026-12-04T23:51:07.149Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9mzstj0005igp4zbfqlvus | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:51:02.787Z | false | 26 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 0 | — | false | 26 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feedback | 200 | 0 | 2026-12-04T23:51:07.767Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9mzstt0007igp4lrrxzmtg | 200 | — | 2026-12-04T23:50:44.657Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9mzzcp02jzigpwb5347duf/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9mzzcp02jzigpwb5347duf/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices/cmx9mzzcp02jzigpwb5347duf/log-consents | 200 | 0 | 2026-12-04T23:51:08.310Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/devices/cmx9mzzcp02jzigpwb5347duf/log-consents | 201 | — | 2026-12-04T23:51:08.897Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 202 | — | 2026-12-04T23:51:09.504Z | false | 21 | pass | pass |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 200 | 1 | 2026-12-04T23:51:09.504Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 200 | 0 | 2026-12-04T23:51:09.563Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 200 | 1 | 2026-12-04T23:51:09.504Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/log-requests | 200 | 0 | 2026-12-04T23:51:09.597Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9mzzcp02jzigpwb5347duf/log-requests/cmx9n0c0002mwigpw94qqxums/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests/cmx9n0c0002mwigpw94qqxums | 200 | 1 | 2026-12-04T23:51:09.504Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests/cmx9n0c0002mwigpw94qqxums | 200 | 0 | 2026-12-04T23:51:09.504Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9mzzcp02jzigpwb5347duf/log-requests/cmx9n0c0002mwigpw94qqxums | 200 | 0 | 2026-12-04T23:51:09.504Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/devices/cmx9mzzcp02jzigpwb5347duf/log-consents/cmx9n0bj402msigpwn6v9u8a0 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 41 | pass | pass |
| GET /api/v1/catalog/features | 200 | 0 | — | false | 33 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/features | 200 | 0 | 2026-12-04T23:51:10.956Z | false | 188 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 21 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-04T23:51:11.183Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 30 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-04T23:51:11.285Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/map | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/map | 200 | 0 | 2026-12-04T23:51:11.318Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-04T23:51:11.339Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 14 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:49:35.859Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-04T23:51:11.402Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-04T23:51:11.443Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 43 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 50 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-04T23:51:18.187Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 470 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 436 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-04T23:51:20.078Z | false | 443 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:51:21.352Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/status | 200 | — | 2026-12-04T23:51:21.352Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/status | 200 | — | 2026-12-04T23:51:21.352Z | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/status | 200 | — | 2026-12-04T23:51:21.352Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:51:21.352Z | false | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices | 200 | 0 | 2026-12-04T23:51:22.633Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/devices/cmx9n0l5302ndigpwzv0jdi0d | 200 | — | 2026-12-04T23:51:21.352Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/display-settings | 200 | 11 | — | — | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/display-settings | 200 | 11 | 2026-12-04T23:51:22.567Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/feed | 200 | 87 | 2026-12-04T23:51:23.808Z | false | 615 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/feed | 200 | 87 | 2026-12-04T23:51:23.808Z | false | 98 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/feed | 200 | 87 | 2026-12-04T23:51:23.808Z | false | 448 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/events | 202 | — | — | — | 54 | pass | pass |
| POST /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:51:25.696Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices | 200 | 0 | 2026-12-04T23:51:25.754Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/actions | 201 | — | 2026-12-04T23:51:26.299Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/actions | 200 | 1 | 2026-12-04T23:51:26.299Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/actions | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/actions | 200 | 0 | 2026-12-04T23:51:26.339Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/actions/cmx9n0oyj02nligpwvu5xv89n/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9n0l5302ndigpwzv0jdi0d/update?version=7.0.0&channel=stable | 200 | — | 2026-12-04T23:51:26.934Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/device-releases | 200 | 0 | 2026-12-04T23:51:26.969Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 11 | pass | pass · Unchanged active state. |
| GET /api/v1/s/k_C6srgU_vnc | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 54 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 46 | pass | pass · Selected empty state; native response. |
| DELETE /api/v1/me/devices/cmx9n0l5302ndigpwzv0jdi0d | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 392 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 382 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 401 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 678 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:49:38.079Z | false | 28 | pass | pass |
| GET /api/v1/events | 200 | 0 | — | false | 30 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events | 200 | 0 | 2026-12-04T23:49:38.220Z | false | 36 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 42 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 41 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 51 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 34 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 39 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 44 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:49:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | 2026-12-04T23:49:24.690Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:49:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | 2026-12-04T23:49:24.711Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | 2026-12-04T23:49:24.741Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | 2026-12-04T23:49:24.757Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | 2026-12-04T23:49:24.778Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 35 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | — | false | 26 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | 2026-12-04T23:49:24.833Z | false | 51 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 109 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 0 | — | false | 104 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 0 | 2026-12-04T23:49:25.200Z | false | 98 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 48 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 0 | — | false | 45 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 0 | 2026-12-04T23:49:24.676Z | false | 41 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 0 | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 0 | 2026-12-04T23:49:25.777Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 40 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 0 | — | false | 31 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 0 | 2026-12-04T23:49:24.676Z | false | 38 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:29:24.193Z | false | 35 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 0 | 2026-12-04T23:49:24.667Z | false | 34 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:49:24.676Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 0 | 2026-12-04T23:49:24.741Z | false | 30 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 114 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 19 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 11 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 11 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
