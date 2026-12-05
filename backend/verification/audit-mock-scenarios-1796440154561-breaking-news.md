# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-breaking-news)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 57 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 13 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 363 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 182 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:43:39.116Z | false | 298 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:43:39.247Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 331 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:43:32.803Z | false | 16 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:43:32.803Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:43:32.803Z | false | 24 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:43:30.668Z | false | 15 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:43:30.668Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:43:30.668Z | false | 22 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 130 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 24 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 40 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 11 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:43:40.214Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:43:40.227Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:43:40.246Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:43:19.053Z | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:43:19.053Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:43:19.053Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:43:19.053Z | false | 10 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:43:19.053Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:43:19.053Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 29 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 25 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 36 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 23 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 23 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 31 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 24 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:43:40.582Z | false | 25 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:43:17.190Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:43:40.630Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:43:15.426Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:43:15.426Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:43:15.426Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:43:19.053Z | false | 21 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:43:19.053Z | false | 19 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:43:19.053Z | false | 26 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 8 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:43:40.780Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:43:40.811Z | false | 67 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:43:40.864Z | false | 45 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:43:40.925Z | false | 62 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:43:40.983Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 25 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:43:16.719Z | false | 28 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:43:41.158Z | false | 31 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:43:41.224Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:43:30.155Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:43:16.683Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 108 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 101 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:43:41.585Z | false | 3 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 345 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 329 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:43:42.543Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:43:42.809Z | false | 15 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:43:42.826Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:43:42.841Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:43:42.858Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:43:42.877Z | false | 17 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:43:42.896Z | false | 17 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:43:42.922Z | false | 26 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 24 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:43:42.988Z | false | 27 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:43:19.053Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:43:19.053Z | — | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:43:19.053Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:43:45.232Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:43:45.232Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:43:45.232Z | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:43:45.232Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:43:45.444Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:43:45.444Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:43:45.444Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9vbgh00001ighcugio4d5h | 200 | — | 2026-12-05T03:43:45.444Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vbgb40fs9igbsghtkgu7n | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:43:48.298Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9vbin20fsbigbsynkc3ji6 | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vbin20fsbigbsynkc3ji6 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:43:50.097Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 186 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 37 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 95 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:43:51.289Z | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:43:51.289Z | — | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:43:51.289Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:43:15.426Z | false | 18 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:43:15.426Z | false | 17 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:43:15.426Z | false | 23 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:43:52.488Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:43:52.488Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:43:52.488Z | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:43:52.488Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9vblwo0fsfigbsqlnv48mf | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 10 | 2026-12-05T03:37:09.096Z | — | 15 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 10 | 2026-12-05T03:37:09.096Z | — | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/jobs | 200 | 10 | 2026-12-05T03:37:09.096Z | false | 18 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/status | 200 | 10 | 2026-12-05T03:37:09.096Z | false | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 10 | 2026-12-05T03:37:09.096Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/status | 200 | 10 | 2026-12-05T03:37:09.096Z | false | 21 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 16 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:43:53.241Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 45 | pass | pass |
| GET /metrics | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:43:30.659Z | true | 80 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:43:30.659Z | true | 83 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:43:30.659Z | true | 86 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:43:53.585Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 23 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 14 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:43:29.951Z | false | 10 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:43:29.951Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:43:29.951Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 20 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:43:29.321Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:43:29.321Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:43:29.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:43:29.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:43:29.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:43:29.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:43:29.000Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:43:29.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:43:29.321Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:43:29.321Z | false | 38 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:43:29.321Z | false | 30 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:43:29.321Z | false | 76 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:43:30.680Z | false | 62 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:43:30.680Z | false | 59 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:43:30.680Z | false | 111 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:43:19.053Z | false | 64 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:43:19.053Z | false | 25 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:43:19.053Z | false | 19 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:43:30.155Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:43:30.155Z | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:43:30.155Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:43:30.155Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:30:00.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:30:00.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:43:30.155Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:43:30.155Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:43:30.155Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:43:29.321Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:43:29.321Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:43:29.321Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:43:29.321Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:43:29.321Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:43:29.321Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:43:29.577Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:43:29.591Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:43:30.802Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796442000/0/0/0.png | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:43:55.284Z | — | 19 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:43:55.284Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:43:55.284Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:43:55.284Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:43:55.284Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vbo2c0ft5igbsdzuei3xw | 200 | — | 2026-12-05T03:43:55.284Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:43:56.554Z | false | 16 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:43:56.554Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:43:56.554Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/notifications/cmx9vbp1l0003ighcdlab2l4h/read | 200 | — | 2026-12-05T03:43:56.554Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:43:56.554Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 345 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=breaking-news | 200 | 1 | 2026-12-05T03:43:57.146Z | false | 65 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:43:58.312Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vbqeg0ft7igbsu0br4oyv | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:43:59.515Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:44:00.758Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:44:00.777Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:44:00.796Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:44:00.814Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:44:00.835Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:44:00.858Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:44:00.895Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:44:01.357Z | false | 44 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:44:01.954Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/76b61cf6-023f-4599-b2c9-6e5e6abf3220 | 200 | 0 | 2026-12-05T03:44:01.946Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/76b61cf6-023f-4599-b2c9-6e5e6abf3220 | 200 | 0 | 2026-12-05T03:44:01.946Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/shelly/76b61cf6-023f-4599-b2c9-6e5e6abf3220 | 200 | 0 | 2026-12-05T03:44:01.946Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/actions/bacf839a-b3a9-4931-a3eb-8cfa77945f2c | 200 | — | 2026-12-05T03:44:01.357Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/bacf839a-b3a9-4931-a3eb-8cfa77945f2c | 200 | — | 2026-12-05T03:44:01.357Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/actions/bacf839a-b3a9-4931-a3eb-8cfa77945f2c | 200 | — | 2026-12-05T03:44:01.357Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/76b61cf6-023f-4599-b2c9-6e5e6abf3220/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 16 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/home | 200 | — | 2026-12-05T03:44:01.946Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/home | 200 | — | 2026-12-05T03:44:01.946Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/home | 200 | 2 | 2026-12-05T03:44:01.946Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:44:07.390Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/home-commands/claim | 200 | — | — | false | 21 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vbrbv0ft8igbs98rs62bg/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/76b61cf6-023f-4599-b2c9-6e5e6abf3220 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:44:10.441Z | false | 14 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:44:10.441Z | false | 7 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:44:10.441Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:44:10.441Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp | 200 | 0 | 2026-12-05T03:44:10.441Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp | 200 | 0 | 2026-12-05T03:44:10.441Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp | 200 | 1 | 2026-12-05T03:44:10.441Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp | 200 | — | 2026-12-05T03:44:10.441Z | false | 24 | pass | pass |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/space | 200 | — | 2026-12-05T03:44:10.441Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/space | 200 | — | 2026-12-05T03:44:10.441Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/space | 200 | 0 | 2026-12-05T03:44:10.441Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/invites | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/invites | 200 | 0 | 2026-12-05T03:44:11.104Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/invites | 202 | — | 2026-12-05T03:44:11.658Z | false | 15 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/lists | 201 | — | 2026-12-05T03:44:14.675Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/lists/cmx9vc30z0ftcigbsx0lhmcsy | 200 | — | 2026-12-05T03:44:14.675Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/lists/cmx9vc30z0ftcigbsx0lhmcsy/items | 201 | — | 2026-12-05T03:44:15.888Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/lists/cmx9vc30z0ftcigbsx0lhmcsy/items/cmx9vc3yo0fteigbs4bqa19og | 200 | — | 2026-12-05T03:44:15.888Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/notes | 201 | — | 2026-12-05T03:44:17.099Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/notes/cmx9vc4wa0ftgigbs0hd9p0te | 200 | — | 2026-12-05T03:44:17.099Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/reminders | 201 | — | 2026-12-05T03:44:18.302Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/reminders/cmx9vc5tq0ftiigbs0ixtzpe8 | 200 | — | 2026-12-05T03:44:18.302Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:44:20.120Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/devices/cmx9vc7880ftjigbsnpcrs8n4 | 200 | — | 2026-12-05T03:44:10.441Z | false | 30 | pass | pass |
| GET /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/household | 200 | — | 2026-12-05T03:44:18.302Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/household | 200 | — | 2026-12-05T03:44:18.302Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/household | 200 | 1 | 2026-12-05T03:44:18.302Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/agenda | 200 | 0 | — | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/agenda | 200 | 0 | 2026-12-05T03:44:22.054Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vc7880ftjigbsnpcrs8n4/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/devices/cmx9vc7880ftjigbsnpcrs8n4 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:44:23.197Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:44:23.220Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:44:23.765Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/ab5720ec-406a-4201-a627-069ed34eb354 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:44:24.410Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:44:24.448Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:44:24.976Z | false | 59 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 36 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/calendars/connections/083aa0dd-f44f-420e-8ddc-4c7fdd9b5d07 | 200 | — | 2026-12-05T03:44:24.976Z | false | 37 | pass | pass |
| POST /api/v1/me/calendars/connections/083aa0dd-f44f-420e-8ddc-4c7fdd9b5d07/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/083aa0dd-f44f-420e-8ddc-4c7fdd9b5d07 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/lists/cmx9vc30z0ftcigbsx0lhmcsy/items/cmx9vc3yo0fteigbs4bqa19og | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/lists/cmx9vc30z0ftcigbsx0lhmcsy | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/notes/cmx9vc4wa0ftgigbs0hd9p0te | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp/reminders/cmx9vc5tq0ftiigbs0ixtzpe8 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9vbzrc0ftaigbsiqrjfyxp | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 125 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 100 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 103 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:44:32.650Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 86 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 85 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 84 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 75 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 76 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 80 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 134 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 141 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 170 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 15 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:44:33.898Z | false | 19 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:44:33.924Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:44:34.016Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:44:24.969Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:44:34.047Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 12 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 22 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:44:35.236Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:44:35.258Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:44:35.804Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:44:36.416Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 32 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:44:36.984Z | false | 23 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:44:36.984Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:44:36.984Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/d791d3b7-7aea-4de0-a954-4967b145f3bc | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:44:38.795Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:44:38.795Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:44:38.795Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:44:38.795Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9vclmz0fufigbswsmfv0ja/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 14 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vbdqk0frzigbs41qjwi9y | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vbdqk0frzigbs41qjwi9y | 200 | — | — | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vbdqk0frzigbs41qjwi9y | 200 | — | 2026-12-05T03:44:24.969Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-5418e4ee3661a76c6cf7 | 200 | 1 | 2026-12-05T03:44:33.985Z | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-5418e4ee3661a76c6cf7 | 200 | 1 | 2026-12-05T03:44:33.985Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-5418e4ee3661a76c6cf7 | 200 | 1 | 2026-12-05T03:44:33.985Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/admin/users/cmx9vchxc0004ighchqhthapo | 200 | — | 2026-12-05T03:44:33.985Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vchxc0004ighchqhthapo | 200 | — | 2026-12-05T03:44:33.985Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:44:40.692Z | false | 20 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 45 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 28 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 14 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:37:09.096Z | false | 15 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:37:09.096Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:37:09.096Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:44:41.844Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-05T03:44:41.854Z | false | 21 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-05T03:44:41.854Z | false | 19 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-05T03:44:41.854Z | false | 26 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vbdqk0frzigbs41qjwi9y | 200 | 50 | 2026-12-05T03:44:41.925Z | false | 13 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vbdqk0frzigbs41qjwi9y | 200 | 50 | 2026-12-05T03:44:41.937Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vbdqk0frzigbs41qjwi9y | 200 | 50 | 2026-12-05T03:44:41.951Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:44:41.990Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:44:42.452Z | — | 17 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 6 | 2026-12-05T03:35:39.425Z | false | 12 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 6 | 2026-12-05T03:35:39.425Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/experiments | 200 | 6 | 2026-12-05T03:35:39.425Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:44:44.262Z | false | 17 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vcpuu0fwqigbstqpmiwez | 200 | — | 2026-12-05T03:44:44.262Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vcpuu0fwqigbstqpmiwez/results | 200 | 0 | 2026-12-05T03:44:44.262Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vcpuu0fwqigbstqpmiwez/results | 200 | 0 | 2026-12-05T03:44:44.262Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/experiments/cmx9vcpuu0fwqigbstqpmiwez/results | 200 | 0 | 2026-12-05T03:44:44.262Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:44:44.956Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/experiments/cmx9vcpuu0fwqigbstqpmiwez/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/experiments | 200 | 0 | — | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/experiments | 200 | 0 | 2026-12-05T03:44:45.506Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/experiments/cmx9vcpuu0fwqigbstqpmiwez/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:44:46.105Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/releases?version=0.0.0-audit.probe42b7da2568cc3b0a | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/releases?version=0.0.0-audit.probe42b7da2568cc3b0a | 200 | 0 | — | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/releases?version=0.0.0-audit.probe42b7da2568cc3b0a | 200 | 0 | 2026-12-05T03:44:46.736Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/releases/cmx9vcrq20fx1igbsmawshctf/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/translations | 200 | 0 | — | false | 20 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:43:30.680Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:43:30.680Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/narration | 200 | — | — | false | 24 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 3 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 29 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 14 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:44:50.341Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:37:09.096Z | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:37:09.096Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:37:09.096Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 11 | 2026-12-05T03:37:09.474Z | false | 23 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 11 | 2026-12-05T03:37:09.474Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 11 | 2026-12-05T03:37:09.474Z | false | 21 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:44:50.933Z | false | 16 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/analytics-settings | 200 | — | — | false | 358 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/analytics-settings | 200 | — | 2026-12-05T03:44:34.556Z | false | 25 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/analytics/events | 202 | — | — | false | 20 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/feedback | 201 | — | 2026-12-05T03:44:52.151Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/feature-flags | 200 | 49 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/feature-flags | 200 | 49 | 2026-12-05T03:44:44.931Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vbdqk0frzigbs41qjwi9y&paired=true&online=true | 200 | 1 | 2026-12-05T03:44:52.753Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vbdqk0frzigbs41qjwi9y&paired=true&online=true | 200 | 1 | 2026-12-05T03:44:52.753Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9vbdqk0frzigbs41qjwi9y&paired=true&online=true | 200 | 1 | 2026-12-05T03:44:52.753Z | false | 20 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei | 200 | — | 2026-12-05T03:44:52.753Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei | 200 | — | 2026-12-05T03:44:52.753Z | false | 15 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei | 200 | — | 2026-12-05T03:44:52.753Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:44:53.358Z | false | 18 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vcwvi0fy4igbs8emjqfzv | 200 | — | 2026-12-05T03:44:53.358Z | false | 30 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vcogk0fwhigbsyd4a6uei | 200 | 1 | 2026-12-05T03:44:53.358Z | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vcogk0fwhigbsyd4a6uei | 200 | 1 | 2026-12-05T03:44:53.358Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vcogk0fwhigbsyd4a6uei | 200 | 1 | 2026-12-05T03:44:53.358Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9vcwvi0fy4igbs8emjqfzv | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:44:55.167Z | false | 20 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:44:55.167Z | false | 15 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:44:55.167Z | false | 21 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:44:55.167Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/broadcasts | 200 | 1 | 2026-12-05T03:44:55.167Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/broadcasts | 200 | 1 | 2026-12-05T03:44:55.167Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/broadcasts | 200 | 1 | 2026-12-05T03:44:55.167Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9vcy9r0fyiigbs8f5ofo53 | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vchxk0005ighcq8dvevk1 | 200 | — | 2026-12-05T03:44:56.383Z | false | 19 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:44:56.383Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:44:56.383Z | false | 22 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:44:56.383Z | false | 27 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9vchxk0005ighcq8dvevk1 | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:44:52.151Z | false | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:44:52.151Z | false | 30 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:44:52.151Z | false | 75 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9vchxr0007ighcio4dthcm | 200 | — | 2026-12-05T03:44:34.000Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9vcogk0fwhigbsyd4a6uei/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9vcogk0fwhigbsyd4a6uei/log-consents | 200 | 0 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/devices/cmx9vcogk0fwhigbsyd4a6uei/log-consents | 200 | 0 | 2026-12-05T03:44:57.616Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/devices/cmx9vcogk0fwhigbsyd4a6uei/log-consents | 201 | — | 2026-12-05T03:44:58.187Z | false | 13 | pass | pass |
| POST /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 202 | — | 2026-12-05T03:44:58.801Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests/cmx9vd12p0fzeigbs5ras3qpq/result | 200 | — | — | false | 14 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests/cmx9vd12p0fzeigbs5ras3qpq | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests/cmx9vd12p0fzeigbs5ras3qpq | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices/cmx9vcogk0fwhigbsyd4a6uei/log-requests/cmx9vd12p0fzeigbs5ras3qpq | 200 | 1 | 2026-12-05T03:44:58.801Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/devices/cmx9vcogk0fwhigbsyd4a6uei/log-consents/cmx9vd0ln0fzaigbs53ckba54 | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 49 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 36 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 147 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:45:00.453Z | false | 18 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 22 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:45:00.524Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:45:00.556Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:45:00.582Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:43:29.321Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:45:00.641Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:45:00.670Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 33 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 38 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:45:07.398Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 417 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 426 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:45:09.242Z | false | 441 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 20 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:45:10.526Z | — | 18 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:45:12.351Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:45:12.363Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:45:12.371Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:45:12.381Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/images/fdfcd3fc-eb3b-43f2-8541-a756411244ca | 200 | — | 2026-12-05T03:45:12.957Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/fdfcd3fc-eb3b-43f2-8541-a756411244ca/url | 200 | — | 2026-12-05T03:45:12.957Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=fdfcd3fc-eb3b-43f2-8541-a756411244ca&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=fdfcd3fc-eb3b-43f2-8541-a756411244ca&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:45:12.957Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=fdfcd3fc-eb3b-43f2-8541-a756411244ca&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:45:12.957Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/img/info?assetId=fdfcd3fc-eb3b-43f2-8541-a756411244ca&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:45:12.957Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/images/fdfcd3fc-eb3b-43f2-8541-a756411244ca/url | 200 | — | 2026-12-05T03:45:12.957Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=fdfcd3fc-eb3b-43f2-8541-a756411244ca&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/images | 200 | 1 | 2026-12-05T03:45:14.207Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/images | 200 | 1 | 2026-12-05T03:45:14.214Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/images | 200 | 1 | 2026-12-05T03:45:14.223Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/images/fdfcd3fc-eb3b-43f2-8541-a756411244ca/url | 200 | — | 2026-12-05T03:45:12.957Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/fdfcd3fc-eb3b-43f2-8541-a756411244ca | 204 | — | — | — | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:45:15.989Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/status | 200 | — | 2026-12-05T03:45:10.526Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/status | 200 | — | 2026-12-05T03:45:10.526Z | — | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/status | 200 | — | 2026-12-05T03:45:10.526Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:45:10.526Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:45:10.526Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:45:10.526Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/devices/cmx9vda4d0fzvigbspcgahbqa | 200 | — | 2026-12-05T03:45:10.526Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/display-settings | 200 | 11 | — | — | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/display-settings | 200 | 11 | 2026-12-05T03:45:11.735Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/display-settings | 200 | 11 | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/feed | 200 | 87 | 2026-12-05T03:45:17.228Z | false | 567 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/feed | 200 | 87 | 2026-12-05T03:45:17.794Z | false | 615 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/feed | 200 | 87 | 2026-12-05T03:45:17.794Z | false | 447 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/events | 202 | — | — | — | 97 | pass | pass |
| POST /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:45:19.583Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:45:19.583Z | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:45:19.583Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/actions | 201 | — | 2026-12-05T03:45:20.184Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/actions | 200 | 1 | 2026-12-05T03:45:20.184Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/actions | 200 | 1 | 2026-12-05T03:45:20.184Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/actions | 200 | 1 | 2026-12-05T03:45:20.184Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/actions/cmx9vdhko0g05igbs0donx0cj/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9vda4d0fzvigbspcgahbqa/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:45:20.826Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 9 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 12 | pass | pass · Unchanged active state. |
| GET /api/v1/s/mHp_fYRy6PMU | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 47 | pass | pass · Selected breaking-news state; native response. |
| DELETE /api/v1/me/devices/cmx9vda4d0fzvigbspcgahbqa | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 315 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 294 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 313 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 444 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:43:30.680Z | false | 23 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:43:30.680Z | false | 25 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:43:30.680Z | false | 31 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 21 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:09:33.242Z | false | 24 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 23 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:09:33.242Z | false | 24 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:43:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:43:00.000Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:43:00.000Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:43:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:43:00.000Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:43:00.000Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 38 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 79 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 64 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:43:19.541Z | false | 71 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 31 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:43:19.131Z | false | 29 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:43:19.951Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 31 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 26 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:43:19.131Z | false | 31 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:23:19.053Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:23:19.053Z | false | 16 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:23:19.053Z | false | 18 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:43:19.131Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=breaking-news | 200 | 1 | 2026-12-05T03:45:28.356Z | false | 50 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 13 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=breaking-news | 200 | 1 | 2026-12-05T03:45:28.356Z | false | 16 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
