# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-night-mode)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 91 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 23 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 17 | pass | pass · Selected night-mode state; native response. |
| GET /health/ready | 200 | — | — | — | 52 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 247 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 241 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:55:20.551Z | false | 319 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:55:20.683Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 353 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:55:12.729Z | false | 17 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:55:12.729Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:55:12.729Z | false | 31 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:55:07.203Z | false | 18 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:55:07.203Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:55:07.203Z | false | 22 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 30 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 27 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 52 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 9 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:55:21.559Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:55:21.575Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:55:21.594Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:54:54.290Z | false | 13 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:54:54.290Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:54:54.290Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:54:54.290Z | false | 11 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:54:54.290Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:54:54.290Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 18 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 58 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 44 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 66 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 32 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 40 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 41 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 25 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:55:22.091Z | false | 37 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:54:49.762Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:55:22.155Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:54:44.961Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:54:44.961Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:54:44.961Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:54:54.290Z | false | 24 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:54:54.290Z | false | 21 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:54:54.290Z | false | 28 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 8 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:55:22.327Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:55:22.363Z | false | 78 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:55:22.425Z | false | 54 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:55:22.497Z | false | 70 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:55:22.564Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 26 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:54:48.529Z | false | 30 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 33 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:55:22.757Z | false | 35 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:55:22.825Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:55:08.907Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:54:48.472Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 265 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 298 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 297 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:55:23.738Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 426 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 340 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:55:24.718Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:55:24.983Z | false | 18 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:55:25.008Z | false | 18 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:55:25.047Z | false | 37 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:55:25.079Z | false | 32 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:55:25.101Z | false | 21 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:55:25.111Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:55:25.123Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:55:25.163Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 41 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:54:54.290Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:54:54.290Z | — | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:54:54.290Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:55:27.428Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:55:27.428Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:55:27.428Z | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:55:27.428Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:55:27.632Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:55:27.632Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:55:27.632Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9vqia80001igxwtejmv9n5 | 200 | — | 2026-12-05T03:55:27.632Z | — | 31 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vqi4k0t4jigbsccf33laf | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:55:30.523Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9vqkhd0t4ligbs4eghxvs2 | 200 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vqkhd0t4ligbs4eghxvs2 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:55:32.323Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 225 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 34 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 85 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:55:33.532Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:55:33.532Z | — | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:55:33.532Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:54:44.961Z | false | 16 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:54:44.961Z | false | 20 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:54:44.961Z | false | 26 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:55:34.745Z | — | 19 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:55:34.745Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:55:34.745Z | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:55:34.745Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9vqnrs0t4pigbsa620kwmo | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 20 | 2026-12-05T03:54:04.934Z | — | 18 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 20 | 2026-12-05T03:54:04.934Z | — | 24 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/jobs | 200 | 20 | 2026-12-05T03:54:04.934Z | false | 28 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/status | 200 | 20 | 2026-12-05T03:54:04.934Z | false | 28 | pass | pass |
| GET /api/v1/admin/status | 200 | 20 | 2026-12-05T03:54:04.934Z | false | 26 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/status | 200 | 20 | 2026-12-05T03:54:04.934Z | false | 26 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 22 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 22 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:55:35.575Z | false | 23 | pass | pass · Selected night-mode state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:55:09.762Z | true | 63 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:55:09.762Z | true | 74 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:55:09.762Z | true | 78 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 11 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:55:35.860Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 9 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:55:08.712Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:55:08.712Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:55:08.712Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:55:07.430Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:55:07.430Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:55:07.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:55:07.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:55:07.000Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:55:07.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:55:07.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:55:07.000Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:55:07.430Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:55:07.430Z | false | 36 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:55:07.430Z | false | 26 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:55:07.430Z | false | 49 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:55:09.797Z | false | 42 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:55:09.797Z | false | 43 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:55:09.797Z | false | 74 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:54:54.290Z | false | 13 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:54:54.290Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:54:54.290Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:55:08.907Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:55:08.907Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:55:08.907Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:55:08.907Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:55:08.907Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:55:08.907Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:55:08.907Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:55:07.430Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:55:07.430Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:55:07.430Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:55:07.430Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:55:07.430Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:55:07.430Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:55:07.980Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:55:08.015Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:55:10.082Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 3 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796442600/0/0/0.png | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:55:37.021Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:55:37.021Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:55:37.021Z | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:55:37.021Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:55:37.021Z | — | 18 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vqpj10t5figbsbhqcol7k | 200 | — | 2026-12-05T03:55:37.021Z | — | 16 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:55:38.272Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:55:38.272Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:55:38.272Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/notifications/cmx9vqqhs0003igxw4bqrxney/read | 200 | — | 2026-12-05T03:55:38.272Z | — | 28 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:55:38.272Z | false | 13 | pass | pass · Replay strictly after Last-Event-ID 684 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=night-mode&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 14 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:55:40.044Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vqrv00t5higbszfp2yw6z | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:55:41.258Z | — | 30 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:55:42.503Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:55:42.516Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:55:42.531Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:55:42.543Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:55:42.557Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:55:42.571Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:55:42.591Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:55:43.102Z | false | 67 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:55:43.695Z | false | 53 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d3870187-47c5-4d00-8f2d-b79fa5cecb9c | 200 | 0 | 2026-12-05T03:55:43.682Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/d3870187-47c5-4d00-8f2d-b79fa5cecb9c | 200 | 0 | 2026-12-05T03:55:43.682Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/shelly/d3870187-47c5-4d00-8f2d-b79fa5cecb9c | 200 | 0 | 2026-12-05T03:55:43.682Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/actions/ede90eca-6cb0-454b-9bfc-f315b070ab03 | 200 | — | 2026-12-05T03:55:43.102Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/ede90eca-6cb0-454b-9bfc-f315b070ab03 | 200 | — | 2026-12-05T03:55:43.102Z | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/actions/ede90eca-6cb0-454b-9bfc-f315b070ab03 | 200 | — | 2026-12-05T03:55:43.102Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 45 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d3870187-47c5-4d00-8f2d-b79fa5cecb9c/switch | 409 | — | — | — | 47 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/home | 200 | — | 2026-12-05T03:55:43.682Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/home | 200 | — | 2026-12-05T03:55:43.682Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/home | 200 | 2 | 2026-12-05T03:55:43.682Z | false | 19 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/home/actions | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:55:49.122Z | false | 16 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vqssq0t5iigbskx18uy6t/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d3870187-47c5-4d00-8f2d-b79fa5cecb9c | 204 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:55:52.183Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:55:52.183Z | false | 7 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:55:52.183Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:55:52.183Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc | 200 | 0 | 2026-12-05T03:55:52.183Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc | 200 | 0 | 2026-12-05T03:55:52.183Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc | 200 | 1 | 2026-12-05T03:55:52.183Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/households/cmx9vr1860t5kigbsxfen23cc | 200 | — | 2026-12-05T03:55:52.183Z | false | 40 | pass | pass |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc/space | 200 | — | 2026-12-05T03:55:52.183Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc/space | 200 | — | 2026-12-05T03:55:52.183Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc/space | 200 | 0 | 2026-12-05T03:55:52.183Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc/invites | 200 | 0 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/households/cmx9vr1860t5kigbsxfen23cc/invites | 200 | 0 | 2026-12-05T03:55:52.872Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/invites | 202 | — | 2026-12-05T03:55:53.392Z | false | 26 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/lists | 201 | — | 2026-12-05T03:55:56.434Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9vr1860t5kigbsxfen23cc/lists/cmx9vr4i90t5migbs8cm7irjb | 200 | — | 2026-12-05T03:55:56.434Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/lists/cmx9vr4i90t5migbs8cm7irjb/items | 201 | — | 2026-12-05T03:55:57.639Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx9vr1860t5kigbsxfen23cc/lists/cmx9vr4i90t5migbs8cm7irjb/items/cmx9vr5fq0t5oigbsg4co7dzy | 200 | — | 2026-12-05T03:55:57.639Z | false | 24 | pass | pass |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/notes | 201 | — | 2026-12-05T03:55:58.858Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9vr1860t5kigbsxfen23cc/notes/cmx9vr6dl0t5qigbsqihc0yuv | 200 | — | 2026-12-05T03:55:58.858Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/reminders | 201 | — | 2026-12-05T03:56:00.078Z | false | 45 | pass | pass |
| PATCH /api/v1/households/cmx9vr1860t5kigbsxfen23cc/reminders/cmx9vr7bi0t5sigbs2rrym6lc | 200 | — | 2026-12-05T03:56:00.078Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9vr1860t5kigbsxfen23cc/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:56:01.893Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9vr1860t5kigbsxfen23cc/devices/cmx9vr8px0t5tigbseobn2ta5 | 200 | — | 2026-12-05T03:55:52.183Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/household | 200 | — | 2026-12-05T03:56:00.078Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/household | 200 | — | 2026-12-05T03:56:00.078Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/household | 200 | 1 | 2026-12-05T03:56:00.078Z | false | 18 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/agenda | 200 | 0 | — | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/agenda | 200 | 0 | 2026-12-05T03:56:03.815Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vr8px0t5tigbseobn2ta5/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/devices/cmx9vr8px0t5tigbseobn2ta5 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:56:04.941Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:56:04.957Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:56:05.526Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/54ec622d-9756-4fa5-b318-d84d37a08ff4 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:56:06.161Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:56:06.197Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:56:06.744Z | false | 56 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/calendars/connections/d372c9de-8d17-431a-9bd9-d76af3889848 | 200 | — | 2026-12-05T03:56:06.744Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/d372c9de-8d17-431a-9bd9-d76af3889848/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d372c9de-8d17-431a-9bd9-d76af3889848 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/lists/cmx9vr4i90t5migbs8cm7irjb/items/cmx9vr5fq0t5oigbsg4co7dzy | 204 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/lists/cmx9vr4i90t5migbs8cm7irjb | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/notes/cmx9vr6dl0t5qigbsqihc0yuv | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc/reminders/cmx9vr7bi0t5sigbs2rrym6lc | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9vr1860t5kigbsxfen23cc | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 91 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 74 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 93 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:56:14.337Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 73 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 76 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 78 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 74 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 82 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 79 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 94 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 107 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 74 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 131 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 124 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 133 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:56:15.513Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:56:15.531Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:56:15.597Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:56:06.736Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:56:15.628Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 88 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 20 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:56:16.913Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:56:16.941Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:56:17.391Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:56:18.004Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:56:18.575Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:56:18.575Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:56:18.575Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/e6642a1a-f448-422f-a4f2-b1baa041d3b6 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:56:20.403Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:56:20.403Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:56:20.403Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:56:20.403Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9vrn020t6pigbsswbcs046/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vqfkb0t49igbsk7fk8n29 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vqfkb0t49igbsk7fk8n29 | 200 | — | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vqfkb0t49igbsk7fk8n29 | 200 | — | 2026-12-05T03:56:06.736Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-e1f55371afeeab2c89b8 | 200 | 1 | 2026-12-05T03:56:15.572Z | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-e1f55371afeeab2c89b8 | 200 | 1 | 2026-12-05T03:56:15.572Z | false | 17 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-e1f55371afeeab2c89b8 | 200 | 1 | 2026-12-05T03:56:15.572Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/admin/users/cmx9vrj9w0004igxwoqrrkwtj | 200 | — | 2026-12-05T03:56:15.572Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vrj9w0004igxwoqrrkwtj | 200 | — | 2026-12-05T03:56:15.572Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 15 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:56:22.273Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 37 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 10 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:54:04.934Z | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:54:04.934Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:54:04.934Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:56:23.424Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-05T03:56:23.435Z | false | 24 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-05T03:56:23.435Z | false | 18 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-05T03:56:23.435Z | false | 23 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vqfkb0t49igbsk7fk8n29 | 200 | 50 | 2026-12-05T03:56:23.502Z | false | 13 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vqfkb0t49igbsk7fk8n29 | 200 | 50 | 2026-12-05T03:56:23.515Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vqfkb0t49igbsk7fk8n29 | 200 | 50 | 2026-12-05T03:56:23.529Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:56:23.569Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:56:24.028Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 11 | 2026-12-05T03:53:58.202Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 11 | 2026-12-05T03:53:58.202Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/experiments | 200 | 11 | 2026-12-05T03:53:58.202Z | false | 18 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:56:25.848Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vrr7b0t90igbsjcb9qvdn | 200 | — | 2026-12-05T03:56:25.848Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vrr7b0t90igbsjcb9qvdn/results | 200 | 0 | 2026-12-05T03:56:25.848Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vrr7b0t90igbsjcb9qvdn/results | 200 | 0 | 2026-12-05T03:56:25.848Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/experiments/cmx9vrr7b0t90igbsjcb9qvdn/results | 200 | 0 | 2026-12-05T03:56:25.848Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:56:26.540Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/experiments/cmx9vrr7b0t90igbsjcb9qvdn/events | 202 | — | — | false | 10 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/experiments | 200 | 0 | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/experiments | 200 | 0 | 2026-12-05T03:56:27.088Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/experiments/cmx9vrr7b0t90igbsjcb9qvdn/events | 202 | — | — | false | 13 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:56:27.686Z | false | 22 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/releases?version=0.0.0-audit.probeae7c8652516bc4ec | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/releases?version=0.0.0-audit.probeae7c8652516bc4ec | 200 | 0 | — | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/releases?version=0.0.0-audit.probeae7c8652516bc4ec | 200 | 0 | 2026-12-05T03:56:28.322Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/releases/cmx9vrt2q0t9bigbs3qtq90yx/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/translations | 200 | 0 | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:55:09.797Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:55:09.797Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/narration | 200 | — | — | false | 25 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/coverage | 404 | — | — | — | 23 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/story-summary | 404 | — | — | — | 20 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 12 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:56:31.917Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:54:04.934Z | false | 29 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:54:04.934Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:54:04.934Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T03:54:05.331Z | false | 21 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T03:54:05.331Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T03:54:05.331Z | false | 19 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:56:32.506Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/analytics-settings | 200 | — | — | false | 328 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/analytics-settings | 200 | — | 2026-12-05T03:56:16.148Z | false | 27 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/feedback | 201 | — | 2026-12-05T03:56:33.717Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/feature-flags | 200 | 49 | 2026-12-05T03:56:26.514Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vqfkb0t49igbsk7fk8n29&paired=true&online=true | 200 | 1 | 2026-12-05T03:56:34.318Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vqfkb0t49igbsk7fk8n29&paired=true&online=true | 200 | 1 | 2026-12-05T03:56:34.318Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9vqfkb0t49igbsk7fk8n29&paired=true&online=true | 200 | 1 | 2026-12-05T03:56:34.318Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw | 200 | — | 2026-12-05T03:56:34.318Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw | 200 | — | 2026-12-05T03:56:34.318Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw | 200 | — | 2026-12-05T03:56:34.318Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:56:34.933Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vry7o0taeigbsfjgeg6zt | 200 | — | 2026-12-05T03:56:34.933Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vrpsr0t8rigbsvmtlz2rw | 200 | 1 | 2026-12-05T03:56:34.933Z | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vrpsr0t8rigbsvmtlz2rw | 200 | 1 | 2026-12-05T03:56:34.933Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vrpsr0t8rigbsvmtlz2rw | 200 | 1 | 2026-12-05T03:56:34.933Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9vry7o0taeigbsfjgeg6zt | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:56:36.751Z | false | 20 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:56:36.751Z | false | 14 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:56:36.751Z | false | 22 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:56:36.751Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/broadcasts | 200 | 1 | 2026-12-05T03:56:36.751Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/broadcasts | 200 | 1 | 2026-12-05T03:56:36.751Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/broadcasts | 200 | 1 | 2026-12-05T03:56:36.751Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9vrzm70tasigbspptnqijt | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vrja10005igxw265pinc9 | 200 | — | 2026-12-05T03:56:37.957Z | false | 29 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:56:37.957Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:56:37.957Z | false | 29 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:56:37.957Z | false | 28 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9vrja10005igxw265pinc9 | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:56:33.717Z | false | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:56:33.717Z | false | 30 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:56:33.717Z | false | 34 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9vrja60007igxwe8znsdae | 200 | — | 2026-12-05T03:56:15.582Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-consents | 200 | 0 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-consents | 200 | 0 | 2026-12-05T03:56:39.201Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-consents | 201 | — | 2026-12-05T03:56:39.769Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 202 | — | 2026-12-05T03:56:40.376Z | false | 20 | pass | pass |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests/cmx9vs2ew0tboigbsonh8w6jl/result | 200 | — | — | false | 23 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests/cmx9vs2ew0tboigbsonh8w6jl | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests/cmx9vs2ew0tboigbsonh8w6jl | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 17 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-requests/cmx9vs2ew0tboigbsonh8w6jl | 200 | 1 | 2026-12-05T03:56:40.376Z | false | 26 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/devices/cmx9vrpsr0t8rigbsvmtlz2rw/log-consents/cmx9vs1y10tbkigbsrgqic7k1 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 31 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 118 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 17 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:56:41.932Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 18 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:56:41.992Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:56:42.015Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:56:42.032Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:55:07.430Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:56:42.076Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:56:42.103Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 38 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:56:48.873Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 373 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 388 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:56:50.605Z | false | 396 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 26 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:56:51.904Z | — | 20 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:56:53.737Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:56:53.749Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:56:53.756Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:56:53.765Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/images/0060d9ac-ca16-4abc-8676-ba8e0c50401b | 200 | — | 2026-12-05T03:56:54.336Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/0060d9ac-ca16-4abc-8676-ba8e0c50401b/url | 200 | — | 2026-12-05T03:56:54.336Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=0060d9ac-ca16-4abc-8676-ba8e0c50401b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=0060d9ac-ca16-4abc-8676-ba8e0c50401b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:56:54.336Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=0060d9ac-ca16-4abc-8676-ba8e0c50401b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:56:54.336Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/img/info?assetId=0060d9ac-ca16-4abc-8676-ba8e0c50401b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:56:54.336Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/images/0060d9ac-ca16-4abc-8676-ba8e0c50401b/url | 200 | — | 2026-12-05T03:56:54.336Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=0060d9ac-ca16-4abc-8676-ba8e0c50401b&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/images | 200 | 1 | 2026-12-05T03:56:55.567Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/images | 200 | 1 | 2026-12-05T03:56:55.574Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/images | 200 | 1 | 2026-12-05T03:56:55.586Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/images/0060d9ac-ca16-4abc-8676-ba8e0c50401b/url | 200 | — | 2026-12-05T03:56:54.336Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/0060d9ac-ca16-4abc-8676-ba8e0c50401b | 204 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:56:57.356Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/status | 200 | — | 2026-12-05T03:56:51.904Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/status | 200 | — | 2026-12-05T03:56:51.904Z | — | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/status | 200 | — | 2026-12-05T03:56:51.904Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:56:51.904Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:56:51.904Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:56:51.904Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/devices/cmx9vsbb30tc5igbsngozyfez | 200 | — | 2026-12-05T03:56:51.904Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/display-settings | 200 | 11 | — | — | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/display-settings | 200 | 11 | 2026-12-05T03:56:53.126Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/display-settings | 200 | 11 | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/feed | 200 | 87 | 2026-12-05T03:56:58.592Z | false | 604 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/feed | 200 | 87 | 2026-12-05T03:56:59.200Z | false | 555 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/feed | 200 | 87 | 2026-12-05T03:56:59.200Z | false | 516 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/events | 202 | — | — | — | 98 | pass | pass |
| POST /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:57:01.001Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:57:01.001Z | false | 16 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:57:01.001Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/actions | 201 | — | 2026-12-05T03:57:01.615Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/actions | 200 | 1 | 2026-12-05T03:57:01.615Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/actions | 200 | 1 | 2026-12-05T03:57:01.615Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/actions | 200 | 1 | 2026-12-05T03:57:01.615Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/actions/cmx9vsisu0tcfigbsblpz261w/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9vsbb30tc5igbsngozyfez/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:57:02.262Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 10 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 10 | pass | pass · Unchanged active state. |
| GET /api/v1/s/zW6Z8raj3ttE | 302 | — | — | — | 19 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 51 | pass | pass · Selected night-mode state; native response. |
| DELETE /api/v1/me/devices/cmx9vsbb30tc5igbsngozyfez | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 11 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 299 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 294 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 373 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 432 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:55:09.797Z | false | 22 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:55:09.797Z | false | 24 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:55:09.797Z | false | 31 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 28 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 21 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 27 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 25 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:54:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:54:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:54:00.000Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:54:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:54:00.000Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:54:00.000Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 43 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 63 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 61 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:54:55.012Z | false | 67 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 27 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:54:54.484Z | false | 28 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:54:55.542Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 26 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 29 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:54:54.484Z | false | 28 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:34:54.290Z | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:34:54.290Z | false | 15 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:34:54.290Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:54:54.484Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 12 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=night-mode&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 10 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=night-mode&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 9 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
