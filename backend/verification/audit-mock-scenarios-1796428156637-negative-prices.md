# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-negative-prices)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 45 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 13 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 146 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 150 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T00:23:44.173Z | false | 225 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 1 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T00:23:44.270Z | false | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 1 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 281 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:23:38.812Z | false | 12 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:23:38.812Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:23:38.812Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:23:43.602Z | false | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:23:43.602Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:23:43.602Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T00:23:44.958Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T00:23:44.968Z | false | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-05T00:23:44.979Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:23:27.383Z | false | 9 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:23:27.383Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:23:27.383Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:23:27.383Z | false | 14 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:23:27.383Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:23:27.383Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 28 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 26 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 36 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 28 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 30 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 23 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:23:45.327Z | false | 27 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T00:23:25.869Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:23:45.374Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:23:24.114Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:23:24.114Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:23:24.114Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:23:27.383Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:23:27.383Z | false | 18 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:23:27.383Z | false | 23 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:23:45.510Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:23:24.114Z | false | 34 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:23:24.114Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:23:24.114Z | false | 19 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:23:45.594Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 22 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T00:23:25.416Z | false | 25 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:23:45.754Z | false | 29 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:23:45.809Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T00:23:36.451Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T00:23:25.379Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 100 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 114 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:23:46.170Z | false | 3 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 322 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:23:47.090Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:23:47.123Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 27 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:23:27.383Z | — | 5 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:23:27.383Z | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:23:27.383Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:23:49.212Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:23:49.212Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:23:49.212Z | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:23:49.212Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:23:49.386Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:23:49.386Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:23:49.386Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9o6c960001igx4otsaypog | 200 | — | 2026-12-05T00:23:49.386Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9o6c4b0iefigpwrnxbhisw | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:23:52.309Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9o6ehd0iehigpwxaqcel10 | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9o6ehd0iehigpwxaqcel10 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:23:54.105Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 152 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 207 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 157 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:23:55.299Z | — | 8 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:23:55.299Z | — | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:23:55.299Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:23:24.114Z | false | 16 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:23:24.114Z | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:23:24.114Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:23:56.512Z | — | 16 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:23:56.512Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:23:56.512Z | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:23:56.512Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9o6hr40ieligpwdqsktqtl | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 12 | 2026-12-05T00:22:49.782Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 12 | 2026-12-05T00:22:49.782Z | — | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/jobs | 200 | 12 | 2026-12-05T00:22:49.782Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/status | 200 | 12 | 2026-12-05T00:22:49.782Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 12 | 2026-12-05T00:22:49.782Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/status | 200 | 12 | 2026-12-05T00:22:49.782Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:23:57.218Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:23:36.890Z | true | 65 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:23:36.890Z | true | 56 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:23:36.890Z | true | 62 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:23:57.479Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 46 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 7 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 7 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:23:36.342Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:23:36.342Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:23:36.342Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:23:35.788Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:23:35.788Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:23:35.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:23:35.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:23:35.000Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:23:35.000Z | false | 5 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:23:35.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:23:35.000Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T00:23:35.788Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:23:35.788Z | false | 31 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:23:35.788Z | false | 23 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T00:23:35.788Z | false | 53 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:23:36.909Z | false | 41 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:23:36.909Z | false | 38 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T00:23:36.909Z | false | 79 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:23:27.383Z | false | 15 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:23:27.383Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:23:27.383Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T00:23:36.451Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:23:36.451Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:23:36.451Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T00:23:36.451Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:23:36.451Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:23:36.451Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:23:36.451Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:23:35.788Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:23:35.788Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:23:35.788Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:23:35.788Z | false | 4 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:23:35.788Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:23:35.788Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T00:23:35.995Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T00:23:36.007Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:23:37.017Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796430000/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:23:58.698Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:23:58.698Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:23:58.698Z | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:23:58.698Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:23:58.698Z | — | 17 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9o6jfu0ifbigpwpgc0tspq | 200 | — | 2026-12-05T00:23:58.698Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:23:59.952Z | false | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:23:59.952Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:23:59.952Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/notifications/cmx9o6keo0003igx4ygpjbrkv/read | 200 | — | 2026-12-05T00:23:59.952Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:23:59.952Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 414 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=negative-prices | 200 | 1 | 2026-12-05T00:24:00.554Z | false | 45 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:24:01.724Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9o6lrw0ifdigpw6p7dwftz | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 35 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:24:02.937Z | — | 75 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:24:04.233Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:24:04.251Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:24:04.271Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:24:04.289Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:24:04.306Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:24:04.331Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:24:04.356Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:24:04.775Z | false | 42 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:24:05.372Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/a75231ee-d294-4303-a569-21b0c2484f21 | 200 | 0 | 2026-12-05T00:24:05.364Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/a75231ee-d294-4303-a569-21b0c2484f21 | 200 | 0 | 2026-12-05T00:24:05.364Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/shelly/a75231ee-d294-4303-a569-21b0c2484f21 | 200 | 0 | 2026-12-05T00:24:05.364Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/actions/2144dfc9-e5a4-441c-93aa-70ea09d315eb | 200 | — | 2026-12-05T00:24:04.775Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/2144dfc9-e5a4-441c-93aa-70ea09d315eb | 200 | — | 2026-12-05T00:24:04.775Z | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/actions/2144dfc9-e5a4-441c-93aa-70ea09d315eb | 200 | — | 2026-12-05T00:24:04.775Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/a75231ee-d294-4303-a569-21b0c2484f21/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/home | 200 | — | 2026-12-05T00:24:05.364Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/home | 200 | — | 2026-12-05T00:24:05.364Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/home | 200 | 2 | 2026-12-05T00:24:05.364Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:24:10.827Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/home-commands/claim | 200 | — | — | false | 15 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9o6mpk0ifeigpwwf7amcoi/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/a75231ee-d294-4303-a569-21b0c2484f21 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:24:13.863Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:24:13.863Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:24:13.863Z | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:24:13.863Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm | 200 | 0 | 2026-12-05T00:24:13.863Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm | 200 | 0 | 2026-12-05T00:24:13.863Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm | 200 | 1 | 2026-12-05T00:24:13.863Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/households/cmx9o6v520ifgigpwicrv5imm | 200 | — | 2026-12-05T00:24:13.863Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm/space | 200 | — | 2026-12-05T00:24:13.863Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm/space | 200 | — | 2026-12-05T00:24:13.863Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm/space | 200 | 0 | 2026-12-05T00:24:13.863Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm/invites | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm/invites | 200 | 0 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/households/cmx9o6v520ifgigpwicrv5imm/invites | 200 | 0 | 2026-12-05T00:24:14.523Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/invites | 202 | — | 2026-12-05T00:24:15.071Z | false | 13 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/lists | 201 | — | 2026-12-05T00:24:18.095Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9o6v520ifgigpwicrv5imm/lists/cmx9o6yem0ifiigpwkr4l0enb | 200 | — | 2026-12-05T00:24:18.095Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/lists/cmx9o6yem0ifiigpwkr4l0enb/items | 201 | — | 2026-12-05T00:24:19.306Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9o6v520ifgigpwicrv5imm/lists/cmx9o6yem0ifiigpwkr4l0enb/items/cmx9o6zca0ifkigpw5kji334k | 200 | — | 2026-12-05T00:24:19.306Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/notes | 201 | — | 2026-12-05T00:24:20.517Z | false | 23 | pass | pass |
| PATCH /api/v1/households/cmx9o6v520ifgigpwicrv5imm/notes/cmx9o709w0ifmigpwdr2grdjs | 200 | — | 2026-12-05T00:24:20.517Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/reminders | 201 | — | 2026-12-05T00:24:21.733Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9o6v520ifgigpwicrv5imm/reminders/cmx9o717o0ifoigpw4dfsvfjy | 200 | — | 2026-12-05T00:24:21.733Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9o6v520ifgigpwicrv5imm/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:24:23.543Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx9o6v520ifgigpwicrv5imm/devices/cmx9o72ly0ifpigpw01sfv2gt | 200 | — | 2026-12-05T00:24:13.863Z | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/household | 200 | — | 2026-12-05T00:24:21.733Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/household | 200 | — | 2026-12-05T00:24:21.733Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/household | 200 | 1 | 2026-12-05T00:24:21.733Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/agenda | 200 | 0 | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/agenda | 200 | 0 | 2026-12-05T00:24:25.456Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o72ly0ifpigpw01sfv2gt/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/devices/cmx9o72ly0ifpigpw01sfv2gt | 204 | — | — | — | 42 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:24:26.614Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:24:26.629Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:24:27.174Z | false | 29 | pass | pass |
| DELETE /api/v1/me/parcels/182cc7ec-bd62-4a61-8b05-3c6e6b8b4d0c | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:24:27.812Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:24:27.837Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:24:28.388Z | false | 55 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 30 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/calendars/connections/c090fca3-223c-4315-9cad-288f1566a2bf | 200 | — | 2026-12-05T00:24:28.388Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/c090fca3-223c-4315-9cad-288f1566a2bf/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 17 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/c090fca3-223c-4315-9cad-288f1566a2bf | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/lists/cmx9o6yem0ifiigpwkr4l0enb/items/cmx9o6zca0ifkigpw5kji334k | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/lists/cmx9o6yem0ifiigpwkr4l0enb | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/notes/cmx9o709w0ifmigpwdr2grdjs | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm/reminders/cmx9o717o0ifoigpw4dfsvfjy | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9o6v520ifgigpwicrv5imm | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 68 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 76 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:24:35.892Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 74 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 69 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 73 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 68 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 67 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 68 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 115 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 123 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 126 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:24:36.935Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:24:36.950Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:24:37.016Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:24:28.380Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:24:37.052Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 11 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 23 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:24:38.253Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:24:38.275Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:24:38.823Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:24:39.421Z | false | 3 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 29 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:24:39.993Z | false | 15 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:24:39.993Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:24:39.993Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/655e5c48-cd47-4538-b339-362824fd7912 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:24:41.812Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:24:41.812Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:24:41.812Z | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:24:41.812Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9o7gpg0igligpwndreyjgr/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 17 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o6a000iedigpwf6uxs4ll | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o6a000iedigpwf6uxs4ll | 200 | — | — | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o6a000iedigpwf6uxs4ll | 200 | — | 2026-12-05T00:24:28.380Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-5f36cc3ff5e86948a7b2 | 200 | 1 | 2026-12-05T00:24:36.991Z | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-5f36cc3ff5e86948a7b2 | 200 | 1 | 2026-12-05T00:24:36.991Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-5f36cc3ff5e86948a7b2 | 200 | 1 | 2026-12-05T00:24:36.991Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/admin/users/cmx9o7czj0004igx4g0x51znf | 200 | — | 2026-12-05T00:24:36.991Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx9o7czj0004igx4g0x51znf | 200 | — | 2026-12-05T00:24:36.991Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:24:43.680Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 36 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 10 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:22:49.782Z | false | 15 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:22:49.782Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:22:49.782Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:24:44.836Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-05T00:24:44.845Z | false | 20 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-05T00:24:44.845Z | false | 17 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-05T00:24:44.845Z | false | 23 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9o6a000iedigpwf6uxs4ll | 200 | 50 | 2026-12-05T00:24:44.908Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9o6a000iedigpwf6uxs4ll | 200 | 50 | 2026-12-05T00:24:44.919Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9o6a000iedigpwf6uxs4ll | 200 | 50 | 2026-12-05T00:24:44.931Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:24:44.968Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:24:45.431Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 7 | 2026-12-05T00:22:43.075Z | false | 14 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 7 | 2026-12-05T00:22:43.075Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/experiments | 200 | 7 | 2026-12-05T00:22:43.075Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:24:47.249Z | false | 19 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9o7kwg0iiwigpwjgb6lj69 | 200 | — | 2026-12-05T00:24:47.249Z | false | 28 | pass | pass |
| GET /api/v1/admin/experiments/cmx9o7kwg0iiwigpwjgb6lj69/results | 200 | 0 | 2026-12-05T00:24:47.249Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9o7kwg0iiwigpwjgb6lj69/results | 200 | 0 | 2026-12-05T00:24:47.249Z | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/experiments/cmx9o7kwg0iiwigpwjgb6lj69/results | 200 | 0 | 2026-12-05T00:24:47.249Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:24:47.963Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/experiments/cmx9o7kwg0iiwigpwjgb6lj69/events | 202 | — | — | false | 17 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/experiments | 200 | 0 | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/experiments | 200 | 0 | 2026-12-05T00:24:48.517Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/experiments/cmx9o7kwg0iiwigpwjgb6lj69/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:24:49.118Z | false | 28 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/releases?version=0.0.0-audit.probe9f758d7d5e086fe7 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/releases?version=0.0.0-audit.probe9f758d7d5e086fe7 | 200 | 0 | — | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/releases?version=0.0.0-audit.probe9f758d7d5e086fe7 | 200 | 0 | 2026-12-05T00:24:49.748Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/releases/cmx9o7msl0ij7igpwvn38tk8g/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/translations | 200 | 0 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T00:23:36.909Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 8 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T00:23:36.909Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/coverage | 404 | — | — | — | 18 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/story-summary | 404 | — | — | — | 24 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 12 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:24:53.367Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:22:49.782Z | false | 23 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:22:49.782Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:22:49.782Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 13 | 2026-12-05T00:22:50.109Z | false | 18 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 13 | 2026-12-05T00:22:50.109Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 13 | 2026-12-05T00:22:50.109Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:24:53.966Z | false | 23 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/analytics-settings | 200 | — | — | false | 325 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/analytics-settings | 200 | — | 2026-12-05T00:24:37.573Z | false | 25 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/feedback | 201 | — | 2026-12-05T00:24:55.165Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/feature-flags | 200 | 49 | 2026-12-05T00:24:47.937Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9o6a000iedigpwf6uxs4ll&paired=true&online=true | 200 | 1 | 2026-12-05T00:24:55.766Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9o6a000iedigpwf6uxs4ll&paired=true&online=true | 200 | 1 | 2026-12-05T00:24:55.766Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9o6a000iedigpwf6uxs4ll&paired=true&online=true | 200 | 1 | 2026-12-05T00:24:55.766Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61 | 200 | — | 2026-12-05T00:24:55.766Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61 | 200 | — | 2026-12-05T00:24:55.766Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61 | 200 | — | 2026-12-05T00:24:55.766Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:24:56.378Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9o7ry10ikaigpwwx5nrheq | 200 | — | 2026-12-05T00:24:56.378Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9o7jhz0iinigpw4ve7al61 | 200 | 1 | 2026-12-05T00:24:56.378Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9o7jhz0iinigpw4ve7al61 | 200 | 1 | 2026-12-05T00:24:56.378Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9o7jhz0iinigpw4ve7al61 | 200 | 1 | 2026-12-05T00:24:56.378Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9o7ry10ikaigpwwx5nrheq | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:24:58.191Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:24:58.191Z | false | 15 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:24:58.191Z | false | 19 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:24:58.191Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/broadcasts | 200 | 1 | 2026-12-05T00:24:58.191Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/broadcasts | 200 | 1 | 2026-12-05T00:24:58.191Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/broadcasts | 200 | 1 | 2026-12-05T00:24:58.191Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9o7tcf0ikoigpwhestd1lw | 204 | — | — | — | 24 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9o7czp0005igx47no3vq9f | 200 | — | 2026-12-05T00:24:59.405Z | false | 25 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:24:59.405Z | false | 17 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:24:59.405Z | false | 20 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:24:59.405Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9o7czp0005igx47no3vq9f | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:24:55.165Z | false | 28 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:24:55.165Z | false | 33 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:24:55.165Z | false | 36 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9o7czu0007igx4oxecljz9 | 200 | — | 2026-12-05T00:24:37.002Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9o7jhz0iinigpw4ve7al61/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9o7jhz0iinigpw4ve7al61/log-consents | 200 | 0 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/devices/cmx9o7jhz0iinigpw4ve7al61/log-consents | 200 | 0 | 2026-12-05T00:25:00.634Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/devices/cmx9o7jhz0iinigpw4ve7al61/log-consents | 201 | — | 2026-12-05T00:25:01.217Z | false | 11 | pass | pass |
| POST /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 202 | — | 2026-12-05T00:25:01.829Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests/cmx9o7w5h0ilkigpwcyoswzfi/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests/cmx9o7w5h0ilkigpwcyoswzfi | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests/cmx9o7w5h0ilkigpwcyoswzfi | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices/cmx9o7jhz0iinigpw4ve7al61/log-requests/cmx9o7w5h0ilkigpwcyoswzfi | 200 | 1 | 2026-12-05T00:25:01.829Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/devices/cmx9o7jhz0iinigpw4ve7al61/log-consents/cmx9o7vog0ilgigpwolv0ev18 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 28 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 26 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 111 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:25:03.351Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:25:03.405Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:25:03.426Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:25:03.442Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T00:23:35.788Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:25:03.488Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:25:03.520Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 33 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:25:10.324Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 402 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 416 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:25:12.127Z | false | 403 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 10 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:25:13.406Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/status | 200 | — | 2026-12-05T00:25:13.406Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/status | 200 | — | 2026-12-05T00:25:13.406Z | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/status | 200 | — | 2026-12-05T00:25:13.406Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:25:13.406Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:25:13.406Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:25:13.406Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/devices/cmx9o85320im1igpwt1nm1g0m | 200 | — | 2026-12-05T00:25:13.406Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/display-settings | 200 | 11 | 2026-12-05T00:25:14.624Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/display-settings | 200 | 11 | — | — | 27 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/feed | 200 | 87 | 2026-12-05T00:25:15.875Z | false | 568 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/feed | 200 | 87 | 2026-12-05T00:25:16.443Z | false | 489 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/feed | 200 | 87 | 2026-12-05T00:25:16.443Z | false | 329 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/events | 202 | — | — | — | 81 | pass | pass |
| POST /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:25:17.974Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:25:17.974Z | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:25:17.974Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/actions | 201 | — | 2026-12-05T00:25:18.588Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/actions | 200 | 1 | 2026-12-05T00:25:18.588Z | false | 5 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/actions | 200 | 1 | 2026-12-05T00:25:18.588Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/actions | 200 | 1 | 2026-12-05T00:25:18.588Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/actions/cmx9o892z0im9igpwxtcnvk6s/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9o85320im1igpwt1nm1g0m/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:25:19.221Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 12 | pass | pass · Unchanged active state. |
| GET /api/v1/s/WVDn5xBHUmx7 | 302 | — | — | — | 17 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass · Selected negative-prices state; native response. |
| DELETE /api/v1/me/devices/cmx9o85320im1igpwt1nm1g0m | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 290 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 270 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 292 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 417 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:23:36.909Z | false | 21 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:23:36.909Z | false | 19 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:23:36.909Z | false | 30 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 23 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 19 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 23 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 19 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 18 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:23:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:23:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:23:00.000Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:23:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:23:00.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:23:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 37 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 58 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 58 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T00:23:27.814Z | false | 62 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 25 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T00:23:27.449Z | false | 28 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T00:23:28.171Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 25 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T00:23:27.449Z | false | 30 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:03:27.383Z | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:03:27.383Z | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:03:27.383Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T00:23:27.449Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 10 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=negative-prices | 200 | 1 | 2026-12-05T00:25:26.587Z | false | 35 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=negative-prices | 200 | 1 | 2026-12-05T00:25:26.587Z | false | 6 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
