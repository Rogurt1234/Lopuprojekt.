# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-stale)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 62 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 15 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass · Selected stale state; native response. |
| GET /health/ready | 200 | — | — | — | 45 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 407 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 179 | pass | pass · Selected stale state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:52:02.106Z | true | 392 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 11 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:52:02.282Z | false | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 382 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:51:55.349Z | false | 24 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:51:55.349Z | false | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:51:55.349Z | false | 28 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:51:53.641Z | false | 19 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:51:53.641Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:51:53.641Z | true | 33 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:52:03.038Z | false | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:52:03.059Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:52:03.078Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:51:41.497Z | false | 17 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:51:41.497Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:51:41.497Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:51:41.497Z | false | 13 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:51:41.497Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:51:41.497Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 42 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | true | 56 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | true | 87 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 49 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | true | 47 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | true | 77 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 52 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 53 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-04T23:52:03.741Z | false | 56 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-04T23:51:39.725Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-04T23:52:03.825Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:51:37.776Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:51:37.776Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:51:37.776Z | true | 27 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:51:41.497Z | false | 38 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:51:41.497Z | true | 58 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:51:41.497Z | true | 57 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 13 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-04T23:52:04.144Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:51:37.776Z | false | 65 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:51:37.776Z | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:51:37.776Z | true | 36 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-04T23:52:04.302Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | true | 37 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:51:39.211Z | true | 41 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | true | 48 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-04T23:52:04.575Z | true | 47 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T23:52:04.679Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-04T23:51:52.666Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-04T23:51:39.170Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 131 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | true | 136 | pass | pass · Selected stale state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | true | 147 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-04T23:52:05.170Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 437 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-04T23:52:06.117Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-04T23:52:06.156Z | false | 18 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 32 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:51:41.497Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:51:41.497Z | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:51:41.497Z | false | 9 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:52:08.216Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:52:08.216Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:52:08.216Z | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:52:08.216Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:52:08.393Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:52:08.393Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:52:08.393Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9n1lft0001igvoa80o1d2x | 200 | — | 2026-12-04T23:52:08.393Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9n1law053jigpw8wy0vqq8 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-04T23:52:11.306Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9n1nng053ligpwtr2qoub5 | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9n1nng053ligpwtr2qoub5 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-04T23:52:13.095Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 179 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 139 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 211 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:52:14.299Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:52:14.299Z | — | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:52:14.299Z | false | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:51:37.776Z | false | 19 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:51:37.776Z | true | 20 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:51:37.776Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:52:15.504Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:52:15.504Z | — | 6 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:52:15.504Z | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:52:15.504Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9n1qxb053pigpwlsfq5xp0 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T23:51:01.603Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T23:51:01.603Z | — | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T23:51:01.603Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T23:51:01.603Z | false | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T23:51:01.603Z | false | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T23:51:01.603Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-04T23:52:16.231Z | false | 22 | pass | pass · Selected stale state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 32 | pass | pass |
| GET /metrics | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:51:53.152Z | true | 64 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:51:53.152Z | true | 73 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:51:53.152Z | true | 71 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-04T23:52:16.506Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 11 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 11 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:51:52.541Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:51:52.541Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:51:52.541Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:51:51.903Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:51:51.903Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:51:51.903Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:51:51.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:51:51.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:51:51.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:51:51.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:51:51.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:51:51.000Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-04T23:51:51.903Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:51:51.903Z | false | 32 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:51:51.903Z | true | 24 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T23:51:51.903Z | true | 63 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:51:53.171Z | false | 44 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:51:53.171Z | true | 48 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-04T23:51:53.171Z | true | 77 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:51:41.497Z | false | 16 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:51:41.497Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:51:41.497Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:51:52.666Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:51:52.666Z | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:51:52.666Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:51:52.666Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:45:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:45:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:45:00.000Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:51:52.666Z | false | 18 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:51:52.666Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:51:52.666Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 13 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:51:51.903Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:51:51.903Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:51:51.903Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:51:51.903Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:51:51.903Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:51:51.903Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:51:52.153Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:51:52.167Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:51:41.497Z | false | 14 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:51:41.497Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:51:41.497Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796428200/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:52:17.990Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:52:17.990Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:52:17.990Z | false | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:52:17.990Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:52:17.990Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9n1sud054figpwk1vn6eor | 200 | — | 2026-12-04T23:52:17.990Z | — | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:52:19.246Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:52:19.246Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:52:19.246Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/notifications/cmx9n1tta0003igvochj6ejoa/read | 200 | — | 2026-12-04T23:52:19.246Z | — | 15 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:52:19.246Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 75 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 17 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:52:21.024Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9n1v6o054higpwqqwxwv6k | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:52:22.227Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-04T23:52:23.475Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:52:23.495Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-04T23:52:23.510Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-04T23:52:23.530Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-04T23:52:23.550Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-04T23:52:23.568Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-04T23:52:23.595Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:52:24.061Z | false | 37 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:52:24.672Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/f771dd9a-8197-4ceb-a988-d37090f0b815 | 200 | 0 | 2026-12-04T23:52:24.663Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/f771dd9a-8197-4ceb-a988-d37090f0b815 | 200 | 0 | 2026-12-04T23:52:24.663Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/shelly/f771dd9a-8197-4ceb-a988-d37090f0b815 | 200 | 0 | 2026-12-04T23:52:24.663Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/actions/5ef5b723-b8df-42ad-a23f-523b78ed83f8 | 200 | — | 2026-12-04T23:52:24.061Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/5ef5b723-b8df-42ad-a23f-523b78ed83f8 | 200 | — | 2026-12-04T23:52:24.061Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/actions/5ef5b723-b8df-42ad-a23f-523b78ed83f8 | 200 | — | 2026-12-04T23:52:24.061Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/f771dd9a-8197-4ceb-a988-d37090f0b815/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/home | 200 | — | 2026-12-04T23:52:24.663Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/home | 200 | — | 2026-12-04T23:52:24.663Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/home | 200 | 2 | 2026-12-04T23:52:24.663Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:52:30.132Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9n1w42054iigpwoi5xtg43/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/f771dd9a-8197-4ceb-a988-d37090f0b815 | 204 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:52:33.175Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:52:33.175Z | false | 10 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:52:33.175Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:52:33.175Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q | 200 | 0 | 2026-12-04T23:52:33.175Z | false | 12 | pass | pass |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q | 200 | 0 | 2026-12-04T23:52:33.175Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q | 200 | 1 | 2026-12-04T23:52:33.175Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/households/cmx9n24k6054kigpwx121jv5q | 200 | — | 2026-12-04T23:52:33.175Z | false | 37 | pass | pass |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q/space | 200 | — | 2026-12-04T23:52:33.175Z | false | 16 | pass | pass |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q/space | 200 | — | 2026-12-04T23:52:33.175Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q/space | 200 | 0 | 2026-12-04T23:52:33.175Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q/invites | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q/invites | 200 | 0 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9n24k6054kigpwx121jv5q/invites | 200 | 0 | 2026-12-04T23:52:33.899Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/invites | 202 | — | 2026-12-04T23:52:34.377Z | false | 16 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/lists | 201 | — | 2026-12-04T23:52:37.408Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx9n24k6054kigpwx121jv5q/lists/cmx9n27tr054migpwprvmle2b | 200 | — | 2026-12-04T23:52:37.408Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/lists/cmx9n27tr054migpwprvmle2b/items | 201 | — | 2026-12-04T23:52:38.619Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx9n24k6054kigpwx121jv5q/lists/cmx9n27tr054migpwprvmle2b/items/cmx9n28rf054oigpwl8isn1rr | 200 | — | 2026-12-04T23:52:38.619Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/notes | 201 | — | 2026-12-04T23:52:39.841Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9n24k6054kigpwx121jv5q/notes/cmx9n29pd054qigpw3yeo619d | 200 | — | 2026-12-04T23:52:39.841Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/reminders | 201 | — | 2026-12-04T23:52:41.049Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9n24k6054kigpwx121jv5q/reminders/cmx9n2amx054sigpw8h4hs1hz | 200 | — | 2026-12-04T23:52:41.049Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9n24k6054kigpwx121jv5q/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:52:42.867Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmx9n24k6054kigpwx121jv5q/devices/cmx9n2c1f054tigpwal5l3awz | 200 | — | 2026-12-04T23:52:33.175Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/household | 200 | — | 2026-12-04T23:52:41.049Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/household | 200 | — | 2026-12-04T23:52:41.049Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/household | 200 | 1 | 2026-12-04T23:52:41.049Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/agenda | 200 | 0 | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/agenda | 200 | 0 | 2026-12-04T23:52:44.811Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2c1f054tigpwal5l3awz/household/actions | 200 | — | — | false | 34 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/devices/cmx9n2c1f054tigpwal5l3awz | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-04T23:52:45.931Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-04T23:52:45.949Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:52:46.511Z | false | 29 | pass | pass |
| DELETE /api/v1/me/parcels/e24584aa-78b0-4195-a20b-f10e4af8f0ba | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-04T23:52:47.147Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-04T23:52:47.184Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:52:47.727Z | false | 59 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 33 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/calendars/connections/db1b0875-f244-477e-a89a-fc1d5abd7668 | 200 | — | 2026-12-04T23:52:47.727Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/db1b0875-f244-477e-a89a-fc1d5abd7668/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/db1b0875-f244-477e-a89a-fc1d5abd7668 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/lists/cmx9n27tr054migpwprvmle2b/items/cmx9n28rf054oigpwl8isn1rr | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/lists/cmx9n27tr054migpwprvmle2b | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/notes/cmx9n29pd054qigpw3yeo619d | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q/reminders/cmx9n2amx054sigpw8h4hs1hz | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9n24k6054kigpwx121jv5q | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 94 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 93 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 100 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-04T23:52:55.323Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 102 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 86 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 93 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 85 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 89 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 87 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 87 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | true | 81 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | true | 84 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 144 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | true | 150 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | true | 147 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-04T23:52:56.619Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-04T23:52:56.638Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-04T23:52:56.706Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-04T23:52:47.719Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-04T23:52:56.741Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 26 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-04T23:52:57.948Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-04T23:52:57.977Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-04T23:52:58.505Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-04T23:52:59.123Z | true | 4 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 33 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:52:59.700Z | false | 23 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:52:59.700Z | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:52:59.700Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/1a5609d8-c327-46d1-9b3f-23be1587fefd | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:53:01.526Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:53:01.526Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:53:01.526Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:53:01.526Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9n2qfq055pigpwcietp19f/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 15 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n1j8z053higpwjspg7wwm | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n1j8z053higpwjspg7wwm | 200 | — | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9n1j8z053higpwjspg7wwm | 200 | — | 2026-12-04T23:52:47.719Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-b8f7386643c216c61066 | 200 | 1 | 2026-12-04T23:52:56.679Z | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b8f7386643c216c61066 | 200 | 1 | 2026-12-04T23:52:56.679Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-b8f7386643c216c61066 | 200 | 1 | 2026-12-04T23:52:56.679Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/admin/users/cmx9n2mp30004igvozkysepw7 | 200 | — | 2026-12-04T23:52:56.679Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx9n2mp30004igvozkysepw7 | 200 | — | 2026-12-04T23:52:56.679Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-04T23:53:03.407Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 35 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:51:01.603Z | false | 14 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:51:01.603Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:51:01.603Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:53:04.553Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T23:53:04.562Z | false | 26 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T23:53:04.562Z | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T23:53:04.562Z | true | 23 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9n1j8z053higpwjspg7wwm | 200 | 50 | 2026-12-04T23:53:04.635Z | false | 14 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9n1j8z053higpwjspg7wwm | 200 | 50 | 2026-12-04T23:53:04.648Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9n1j8z053higpwjspg7wwm | 200 | 50 | 2026-12-04T23:53:04.666Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-04T23:53:04.716Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:53:05.148Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-04T23:50:54.931Z | false | 10 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-04T23:50:54.931Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-04T23:50:54.931Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:53:06.974Z | false | 17 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9n2un10580igpwvm3b55xj | 200 | — | 2026-12-04T23:53:06.974Z | false | 19 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n2un10580igpwvm3b55xj/results | 200 | 0 | 2026-12-04T23:53:06.974Z | false | 18 | pass | pass |
| GET /api/v1/admin/experiments/cmx9n2un10580igpwvm3b55xj/results | 200 | 0 | 2026-12-04T23:53:06.974Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/experiments/cmx9n2un10580igpwvm3b55xj/results | 200 | 0 | 2026-12-04T23:53:06.974Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-04T23:53:07.659Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/experiments/cmx9n2un10580igpwvm3b55xj/events | 202 | — | — | false | 17 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/experiments | 200 | 0 | — | false | 27 | pass | pass |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/experiments | 200 | 0 | — | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/experiments | 200 | 0 | 2026-12-04T23:53:08.263Z | true | 28 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/experiments/cmx9n2un10580igpwvm3b55xj/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:53:08.845Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/releases?version=0.0.0-audit.probeb42ddc821d554dfe | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/releases?version=0.0.0-audit.probeb42ddc821d554dfe | 200 | 0 | — | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/releases?version=0.0.0-audit.probeb42ddc821d554dfe | 200 | 0 | 2026-12-04T23:53:09.482Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/releases/cmx9n2wir058bigpw1icp5iua/seen | 404 | — | — | — | 17 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 11 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/translations | 200 | 0 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 16 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:51:53.171Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:51:53.171Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/narration | 200 | — | — | false | 28 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 5 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/coverage | 404 | — | — | — | 20 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/story-summary | 404 | — | — | — | 17 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 11 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:53:13.054Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:51:01.603Z | false | 23 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:51:01.603Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:51:01.603Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-04T23:51:01.979Z | false | 18 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-04T23:51:01.979Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-04T23:51:01.979Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:53:13.653Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/analytics-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/analytics-settings | 200 | — | — | true | 365 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/analytics-settings | 200 | — | 2026-12-04T23:52:57.254Z | true | 28 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/feedback | 201 | — | 2026-12-04T23:53:14.860Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/feature-flags | 200 | 49 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/feature-flags | 200 | 49 | 2026-12-04T23:53:07.633Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9n1j8z053higpwjspg7wwm&paired=true&online=true | 200 | 1 | 2026-12-04T23:53:15.467Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9n1j8z053higpwjspg7wwm&paired=true&online=true | 200 | 1 | 2026-12-04T23:53:15.467Z | false | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9n1j8z053higpwjspg7wwm&paired=true&online=true | 200 | 1 | 2026-12-04T23:53:15.467Z | false | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9 | 200 | — | 2026-12-04T23:53:15.467Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9 | 200 | — | 2026-12-04T23:53:15.467Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9 | 200 | — | 2026-12-04T23:53:15.467Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:53:16.076Z | false | 17 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9n31nv059eigpw950ji97w | 200 | — | 2026-12-04T23:53:16.076Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n2t8c057rigpwephwk3t9 | 200 | 1 | 2026-12-04T23:53:16.076Z | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n2t8c057rigpwephwk3t9 | 200 | 1 | 2026-12-04T23:53:16.076Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9n2t8c057rigpwephwk3t9 | 200 | 1 | 2026-12-04T23:53:16.076Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9n31nv059eigpw950ji97w | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:53:17.888Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:53:17.888Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:53:17.888Z | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:53:17.888Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/broadcasts | 200 | 1 | 2026-12-04T23:53:17.888Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/broadcasts | 200 | 1 | 2026-12-04T23:53:17.888Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/broadcasts | 200 | 1 | 2026-12-04T23:53:17.888Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9n3328059sigpwdru7h9ng | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9n2mp80005igvolpzvmv7g | 200 | — | 2026-12-04T23:53:19.115Z | false | 22 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:53:19.115Z | false | 18 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:53:19.115Z | true | 24 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:53:19.115Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9n2mp80005igvolpzvmv7g | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:53:14.860Z | false | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:53:14.860Z | true | 24 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:53:14.860Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9n2mpc0007igvo75h2hfbk | 200 | — | 2026-12-04T23:52:56.689Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9n2t8c057rigpwephwk3t9/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9n2t8c057rigpwephwk3t9/log-consents | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/devices/cmx9n2t8c057rigpwephwk3t9/log-consents | 200 | 0 | 2026-12-04T23:53:20.350Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/devices/cmx9n2t8c057rigpwephwk3t9/log-consents | 201 | — | 2026-12-04T23:53:20.921Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 202 | — | 2026-12-04T23:53:21.531Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 200 | 1 | 2026-12-04T23:53:21.531Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 200 | 1 | 2026-12-04T23:53:21.531Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 200 | 1 | 2026-12-04T23:53:21.531Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 200 | 1 | 2026-12-04T23:53:21.531Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 200 | 1 | 2026-12-04T23:53:21.531Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/log-requests | 200 | 1 | 2026-12-04T23:53:21.531Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n2t8c057rigpwephwk3t9/log-requests/cmx9n35ve05aoigpw7uy1w32n/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests/cmx9n35ve05aoigpw7uy1w32n | 200 | 1 | 2026-12-04T23:53:21.531Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests/cmx9n35ve05aoigpw7uy1w32n | 200 | 1 | 2026-12-04T23:53:21.531Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9n2t8c057rigpwephwk3t9/log-requests/cmx9n35ve05aoigpw7uy1w32n | 200 | 1 | 2026-12-04T23:53:21.531Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/devices/cmx9n2t8c057rigpwephwk3t9/log-consents/cmx9n35eg05akigpwkefr5ava | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 30 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 33 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 151 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 22 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-04T23:53:23.161Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-04T23:53:23.237Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-04T23:53:23.266Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-04T23:53:23.286Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:51:51.903Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-04T23:53:23.343Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-04T23:53:23.374Z | false | 11 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 37 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 47 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-04T23:53:30.110Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 669 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | true | 687 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-04T23:53:32.629Z | true | 608 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 13 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 28 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:53:33.920Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/status | 200 | — | 2026-12-04T23:53:33.920Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/status | 200 | — | 2026-12-04T23:53:33.920Z | — | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/status | 200 | — | 2026-12-04T23:53:33.920Z | false | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:53:33.920Z | false | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:53:33.920Z | false | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:53:33.920Z | false | 11 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/devices/cmx9n3ffk05b5igpw53yxkv9w | 200 | — | 2026-12-04T23:53:33.920Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/display-settings | 200 | 11 | — | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/display-settings | 200 | 11 | 2026-12-04T23:53:35.131Z | false | 9 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/feed | 200 | 87 | 2026-12-04T23:53:36.386Z | false | 668 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/feed | 200 | 87 | 2026-12-04T23:53:37.056Z | true | 641 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/feed | 200 | 87 | 2026-12-04T23:53:37.056Z | true | 470 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/events | 202 | — | — | — | 90 | pass | pass |
| POST /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:53:38.904Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:53:38.904Z | false | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:53:38.904Z | false | 17 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/actions | 201 | — | 2026-12-04T23:53:39.517Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/actions | 200 | 1 | 2026-12-04T23:53:39.517Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/actions | 200 | 1 | 2026-12-04T23:53:39.517Z | false | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/actions | 200 | 1 | 2026-12-04T23:53:39.517Z | false | 9 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/actions/cmx9n3jr105bdigpwsokbtry9/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9n3ffk05b5igpw53yxkv9w/update?version=7.0.0&channel=stable | 200 | — | 2026-12-04T23:53:40.154Z | false | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 14 | pass | pass · Unchanged active state. |
| GET /api/v1/s/G6DoVHdI9ZLj | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 55 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 56 | pass | pass · Selected stale state; native response. |
| DELETE /api/v1/me/devices/cmx9n3ffk05b5igpw53yxkv9w | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 424 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 409 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 420 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 711 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:51:53.171Z | false | 37 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:51:53.171Z | true | 43 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:51:53.171Z | true | 56 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 53 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | true | 38 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-04T23:49:35.745Z | true | 35 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 33 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | true | 30 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-04T23:49:35.745Z | true | 32 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:51:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:51:00.000Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:51:00.000Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:51:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:51:00.000Z | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:51:00.000Z | true | 29 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | true | 31 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | true | 77 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 98 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | true | 94 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-04T23:51:41.962Z | true | 96 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 38 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | true | 40 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-04T23:51:41.571Z | true | 39 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-04T23:51:42.336Z | true | 23 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 40 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | true | 44 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-04T23:51:41.571Z | true | 43 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:31:41.497Z | false | 30 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:31:41.497Z | true | 20 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:31:41.497Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:51:41.571Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 20 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 10 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
