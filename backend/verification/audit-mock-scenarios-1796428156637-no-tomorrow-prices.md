# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-no-tomorrow-prices)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 44 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /health/ready | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 319 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 152 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T00:25:48.504Z | false | 221 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T00:25:48.602Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 286 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:25:43.079Z | false | 12 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:25:43.079Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:25:43.079Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:25:47.745Z | false | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:25:47.745Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:25:47.745Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T00:25:49.294Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T00:25:49.306Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-05T00:25:49.317Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:25:31.484Z | false | 8 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:25:31.484Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:25:31.484Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:25:31.484Z | false | 8 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:25:31.484Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:25:31.484Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 26 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 23 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 32 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 22 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | 2026-12-05T00:25:49.512Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 21 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:25:49.578Z | false | 23 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T00:25:29.953Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:25:49.621Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:25:28.298Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:25:28.298Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:25:28.298Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:25:31.484Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:25:31.484Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:25:31.484Z | false | 23 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 8 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:25:49.757Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:25:28.298Z | false | 29 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:25:28.298Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:25:28.298Z | false | 19 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:25:49.834Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T00:25:29.529Z | false | 27 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 28 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:25:50.001Z | false | 32 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:25:50.071Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T00:25:40.740Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T00:25:29.494Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 102 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 97 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 106 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:25:50.418Z | false | 3 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 319 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 280 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:25:51.326Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 14 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:25:51.360Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:25:31.484Z | — | 8 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:25:31.484Z | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:25:31.484Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:25:53.459Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:25:53.459Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:25:53.459Z | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:25:53.459Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:25:53.614Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:25:53.614Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:25:53.614Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9o903y0001ign8zmkbn5lr | 200 | — | 2026-12-05T00:25:53.614Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9o8zzm0l27igpwhmz6rg7z | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 59 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:25:56.581Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9o92bv0l29igpwz204qn9o | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9o92bv0l29igpwz204qn9o | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:25:58.334Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 168 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 92 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 143 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:25:59.533Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:25:59.533Z | — | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:25:59.533Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:25:28.298Z | false | 16 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:25:28.298Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:25:28.298Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:26:00.736Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:26:00.736Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:26:00.736Z | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:26:00.736Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9o95ls0l2digpw7ct7zqy4 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 14 | 2026-12-05T00:24:53.988Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 14 | 2026-12-05T00:24:53.988Z | — | 16 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/jobs | 200 | 14 | 2026-12-05T00:24:53.988Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/status | 200 | 14 | 2026-12-05T00:24:53.988Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 14 | 2026-12-05T00:24:53.988Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/status | 200 | 14 | 2026-12-05T00:24:53.988Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:26:01.457Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:25:41.154Z | true | 68 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:25:41.154Z | true | 71 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:25:41.154Z | true | 77 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:26:01.742Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 10 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 11 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 13 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:25:40.620Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:25:40.620Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:25:40.620Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:25:40.072Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:25:40.072Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:25:40.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:25:40.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:25:40.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:25:40.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:25:40.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:25:40.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T00:25:40.072Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:25:40.072Z | false | 32 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:25:40.072Z | false | 23 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T00:25:40.072Z | false | 54 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:25:41.174Z | false | 47 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:25:41.174Z | false | 44 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T00:25:41.174Z | false | 79 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:25:31.484Z | false | 15 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:25:31.484Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:25:31.484Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T00:25:40.740Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 19 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:25:40.740Z | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:25:40.740Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T00:25:40.740Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:25:40.740Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:25:40.740Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:25:40.740Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:25:40.072Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:25:40.072Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:25:40.072Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:25:40.072Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:25:40.072Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:25:40.072Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T00:25:40.281Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T00:25:40.294Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:25:41.278Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796430000/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:26:03.137Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:26:03.137Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:26:03.137Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:26:03.137Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:26:03.137Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9o97gh0l33igpw7809vzs2 | 200 | — | 2026-12-05T00:26:03.137Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:26:04.392Z | false | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:26:04.392Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:26:04.392Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/notifications/cmx9o98fc0003ign8duc26xa0/read | 200 | — | 2026-12-05T00:26:04.392Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:26:04.392Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 483 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=no-tomorrow-prices&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 19 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:26:06.155Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9o99sb0l35igpwf5qqimoq | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:26:07.361Z | — | 33 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:26:08.611Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:26:08.626Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:26:08.645Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:26:08.663Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:26:08.679Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:26:08.698Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:26:08.724Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:26:09.207Z | false | 40 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:26:09.811Z | false | 32 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/4893523d-6471-4cd8-92c0-5d01bfdf4868 | 200 | 0 | 2026-12-05T00:26:09.804Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/4893523d-6471-4cd8-92c0-5d01bfdf4868 | 200 | 0 | 2026-12-05T00:26:09.804Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/shelly/4893523d-6471-4cd8-92c0-5d01bfdf4868 | 200 | 0 | 2026-12-05T00:26:09.804Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/actions/0a44e3cd-d0c1-4436-beae-18c324d5cced | 200 | — | 2026-12-05T00:26:09.207Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/0a44e3cd-d0c1-4436-beae-18c324d5cced | 200 | — | 2026-12-05T00:26:09.207Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/actions/0a44e3cd-d0c1-4436-beae-18c324d5cced | 200 | — | 2026-12-05T00:26:09.207Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/4893523d-6471-4cd8-92c0-5d01bfdf4868/switch | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/home | 200 | — | 2026-12-05T00:26:09.804Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/home | 200 | — | 2026-12-05T00:26:09.804Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/home | 200 | 2 | 2026-12-05T00:26:09.804Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/home/actions | 409 | — | — | — | 27 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:26:15.258Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9o9aps0l36igpwb58hoou3/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/4893523d-6471-4cd8-92c0-5d01bfdf4868 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:26:18.299Z | false | 15 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:26:18.299Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:26:18.299Z | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:26:18.299Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u | 200 | 0 | 2026-12-05T00:26:18.299Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u | 200 | 0 | 2026-12-05T00:26:18.299Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u | 200 | 1 | 2026-12-05T00:26:18.299Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/households/cmx9o9j5n0l38igpwmzslup7u | 200 | — | 2026-12-05T00:26:18.299Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/space | 200 | — | 2026-12-05T00:26:18.299Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/space | 200 | — | 2026-12-05T00:26:18.299Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/space | 200 | 0 | 2026-12-05T00:26:18.299Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/invites | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/invites | 200 | 0 | 2026-12-05T00:26:18.971Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/invites | 202 | — | 2026-12-05T00:26:19.520Z | false | 21 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/members/missing | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/lists | 201 | — | 2026-12-05T00:26:22.557Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/lists/cmx9o9mfw0l3aigpws3i8fruh | 200 | — | 2026-12-05T00:26:22.557Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/lists/cmx9o9mfw0l3aigpws3i8fruh/items | 201 | — | 2026-12-05T00:26:23.761Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/lists/cmx9o9mfw0l3aigpws3i8fruh/items/cmx9o9ndd0l3cigpw8fesmkbr | 200 | — | 2026-12-05T00:26:23.761Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/notes | 201 | — | 2026-12-05T00:26:24.992Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/notes/cmx9o9obk0l3eigpwdxxmwv7i | 200 | — | 2026-12-05T00:26:24.992Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/reminders | 201 | — | 2026-12-05T00:26:26.204Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/reminders/cmx9o9p980l3gigpwv2jpbl7a | 200 | — | 2026-12-05T00:26:26.204Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:26:28.008Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/devices/cmx9o9qnc0l3higpwk95dmy49 | 200 | — | 2026-12-05T00:26:18.299Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/household | 200 | — | 2026-12-05T00:26:26.204Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/household | 200 | — | 2026-12-05T00:26:26.204Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/household | 200 | 1 | 2026-12-05T00:26:26.204Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/agenda | 200 | 0 | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/agenda | 200 | 0 | 2026-12-05T00:26:29.921Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9o9qnc0l3higpwk95dmy49/household/actions | 200 | — | — | false | 35 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/devices/cmx9o9qnc0l3higpwk95dmy49 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:26:31.071Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:26:31.086Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:26:31.648Z | false | 36 | pass | pass |
| DELETE /api/v1/me/parcels/354e8544-1877-4afd-9b02-7d38f23a670c | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:26:32.287Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:26:32.313Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:26:32.874Z | false | 53 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 27 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/calendars/connections/9bd95fe9-4e7e-4866-ab88-4145210f2e86 | 200 | — | 2026-12-05T00:26:32.874Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/9bd95fe9-4e7e-4866-ab88-4145210f2e86/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 14 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/9bd95fe9-4e7e-4866-ab88-4145210f2e86 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/lists/cmx9o9mfw0l3aigpws3i8fruh/items/cmx9o9ndd0l3cigpw8fesmkbr | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/lists/cmx9o9mfw0l3aigpws3i8fruh | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/notes/cmx9o9obk0l3eigpwdxxmwv7i | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u/reminders/cmx9o9p980l3gigpwv2jpbl7a | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9o9j5n0l38igpwmzslup7u | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 36 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 42 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:26:40.293Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 69 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 37 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 39 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 40 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 51 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 36 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 38 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 120 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 74 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 76 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:26:41.056Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:26:41.070Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:26:41.133Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:26:32.864Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:26:41.160Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 11 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 23 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:26:42.383Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:26:42.405Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:26:42.934Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:26:43.549Z | false | 3 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 32 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:26:44.124Z | false | 14 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:26:44.124Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:26:44.124Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/00eb843e-10f3-4bed-b90a-5187be37435b | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:26:45.939Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:26:45.939Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:26:45.939Z | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:26:45.939Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9oa4hf0l4digpwj07pi2ji/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 15 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o8xv40l25igpwv9vg11ur | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o8xv40l25igpwv9vg11ur | 200 | — | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o8xv40l25igpwv9vg11ur | 200 | — | 2026-12-05T00:26:32.864Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-e2f60ece29b9e5b88f1e | 200 | 1 | 2026-12-05T00:26:41.110Z | false | 10 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-e2f60ece29b9e5b88f1e | 200 | 1 | 2026-12-05T00:26:41.110Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-e2f60ece29b9e5b88f1e | 200 | 1 | 2026-12-05T00:26:41.110Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/admin/users/cmx9oa0ra0004ign80nlmy83g | 200 | — | 2026-12-05T00:26:41.110Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmx9oa0ra0004ign80nlmy83g | 200 | — | 2026-12-05T00:26:41.110Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 14 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:26:47.815Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 35 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 10 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 18 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:24:53.988Z | false | 14 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:24:53.988Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:24:53.988Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:26:48.956Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-05T00:26:48.966Z | false | 20 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-05T00:26:48.966Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-05T00:26:48.966Z | false | 22 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9o8xv40l25igpwv9vg11ur | 200 | 50 | 2026-12-05T00:26:49.028Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9o8xv40l25igpwv9vg11ur | 200 | 50 | 2026-12-05T00:26:49.040Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9o8xv40l25igpwv9vg11ur | 200 | 50 | 2026-12-05T00:26:49.052Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:26:49.087Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:26:49.555Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 8 | 2026-12-05T00:24:47.249Z | false | 12 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 8 | 2026-12-05T00:24:47.249Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/experiments | 200 | 8 | 2026-12-05T00:24:47.249Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:26:51.382Z | false | 23 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9oa8ol0l6oigpwf9jk308w | 200 | — | 2026-12-05T00:26:51.382Z | false | 26 | pass | pass |
| GET /api/v1/admin/experiments/cmx9oa8ol0l6oigpwf9jk308w/results | 200 | 0 | 2026-12-05T00:26:51.382Z | false | 19 | pass | pass |
| GET /api/v1/admin/experiments/cmx9oa8ol0l6oigpwf9jk308w/results | 200 | 0 | 2026-12-05T00:26:51.382Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/experiments/cmx9oa8ol0l6oigpwf9jk308w/results | 200 | 0 | 2026-12-05T00:26:51.382Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:26:52.066Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/experiments/cmx9oa8ol0l6oigpwf9jk308w/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/experiments | 200 | 0 | — | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/experiments | 200 | 0 | 2026-12-05T00:26:52.623Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/experiments/cmx9oa8ol0l6oigpwf9jk308w/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:26:53.222Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/releases?version=0.0.0-audit.probed291538e57c6f8e0 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/releases?version=0.0.0-audit.probed291538e57c6f8e0 | 200 | 0 | — | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/releases?version=0.0.0-audit.probed291538e57c6f8e0 | 200 | 0 | 2026-12-05T00:26:53.850Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/releases/cmx9oaajx0l6zigpweunur5wd/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/translations | 200 | 0 | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T00:25:41.174Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T00:25:41.174Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/coverage | 404 | — | — | — | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/story-summary | 404 | — | — | — | 23 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 11 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:26:57.448Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:24:53.988Z | false | 25 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:24:53.988Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:24:53.988Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 15 | 2026-12-05T00:24:54.321Z | false | 26 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 15 | 2026-12-05T00:24:54.321Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 15 | 2026-12-05T00:24:54.321Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:26:58.034Z | false | 15 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/analytics-settings | 200 | — | — | false | 355 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/analytics-settings | 200 | — | 2026-12-05T00:26:41.697Z | false | 25 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/feedback | 201 | — | 2026-12-05T00:26:59.253Z | false | 13 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/feature-flags | 200 | 49 | 2026-12-05T00:26:52.042Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9o8xv40l25igpwv9vg11ur&paired=true&online=true | 200 | 1 | 2026-12-05T00:26:59.866Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9o8xv40l25igpwv9vg11ur&paired=true&online=true | 200 | 1 | 2026-12-05T00:26:59.866Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9o8xv40l25igpwv9vg11ur&paired=true&online=true | 200 | 1 | 2026-12-05T00:26:59.866Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg | 200 | — | 2026-12-05T00:26:59.866Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg | 200 | — | 2026-12-05T00:26:59.866Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg | 200 | — | 2026-12-05T00:26:59.866Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:27:00.485Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9oafpg0l82igpw758c7dfm | 200 | — | 2026-12-05T00:27:00.485Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9oa79u0l6figpw7kmwozfg | 200 | 1 | 2026-12-05T00:27:00.485Z | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9oa79u0l6figpw7kmwozfg | 200 | 1 | 2026-12-05T00:27:00.485Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9oa79u0l6figpw7kmwozfg | 200 | 1 | 2026-12-05T00:27:00.485Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9oafpg0l82igpw758c7dfm | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:27:02.297Z | false | 25 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:27:02.297Z | false | 11 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:27:02.297Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:27:02.297Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/broadcasts | 200 | 1 | 2026-12-05T00:27:02.297Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/broadcasts | 200 | 1 | 2026-12-05T00:27:02.297Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/broadcasts | 200 | 1 | 2026-12-05T00:27:02.297Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9oah3t0l8gigpwgit22mbx | 204 | — | — | — | 21 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9oa0rg0005ign8paxciu86 | 200 | — | 2026-12-05T00:27:03.504Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:27:03.504Z | false | 17 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:27:03.504Z | false | 20 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:27:03.504Z | false | 21 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9oa0rg0005ign8paxciu86 | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:26:59.253Z | false | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:26:59.253Z | false | 20 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:26:59.253Z | false | 21 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9oa0rl0007ign8jfreeakd | 200 | — | 2026-12-05T00:26:41.121Z | false | 22 | pass | pass |
| GET /api/v1/me/devices/cmx9oa79u0l6figpw7kmwozfg/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9oa79u0l6figpw7kmwozfg/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/devices/cmx9oa79u0l6figpw7kmwozfg/log-consents | 200 | 0 | 2026-12-05T00:27:04.749Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/devices/cmx9oa79u0l6figpw7kmwozfg/log-consents | 201 | — | 2026-12-05T00:27:05.321Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 202 | — | 2026-12-05T00:27:05.933Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests/cmx9oajws0l9cigpwgmoku6t4/result | 200 | — | — | false | 13 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests/cmx9oajws0l9cigpwgmoku6t4 | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests/cmx9oajws0l9cigpwgmoku6t4 | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices/cmx9oa79u0l6figpw7kmwozfg/log-requests/cmx9oajws0l9cigpwgmoku6t4 | 200 | 1 | 2026-12-05T00:27:05.933Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/devices/cmx9oa79u0l6figpw7kmwozfg/log-consents/cmx9oajft0l98igpw14iywwa6 | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 28 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 26 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 118 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:27:07.499Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:27:07.556Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:27:07.578Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:27:07.593Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T00:25:40.072Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:27:07.638Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:27:07.663Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 33 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 33 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 40 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:27:14.444Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 368 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 363 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:27:16.103Z | false | 366 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 11 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:27:17.368Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/status | 200 | — | 2026-12-05T00:27:17.368Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/status | 200 | — | 2026-12-05T00:27:17.368Z | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/status | 200 | — | 2026-12-05T00:27:17.368Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:27:17.368Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:27:17.368Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:27:17.368Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/devices/cmx9oasqf0l9tigpwct7020t3 | 200 | — | 2026-12-05T00:27:17.368Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/display-settings | 200 | 11 | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/display-settings | 200 | 11 | 2026-12-05T00:27:18.576Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/feed | 200 | 87 | 2026-12-05T00:27:19.828Z | false | 532 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/feed | 200 | 87 | 2026-12-05T00:27:20.361Z | false | 499 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/feed | 200 | 87 | 2026-12-05T00:27:20.361Z | false | 299 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/events | 202 | — | — | — | 81 | pass | pass |
| POST /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:27:21.870Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:27:21.870Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:27:21.870Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/actions | 201 | — | 2026-12-05T00:27:22.470Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/actions | 200 | 1 | 2026-12-05T00:27:22.470Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/actions | 200 | 1 | 2026-12-05T00:27:22.470Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/actions | 200 | 1 | 2026-12-05T00:27:22.470Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/actions/cmx9oawo60la1igpwg6ieu856/ack | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9oasqf0l9tigpwct7020t3/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:27:23.115Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 13 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 14 | pass | pass · Unchanged active state. |
| GET /api/v1/s/EQifSoR-NZLm | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 6 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 55 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 57 | pass | pass · Selected no-tomorrow-prices state; native response. |
| DELETE /api/v1/me/devices/cmx9oasqf0l9tigpwct7020t3 | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 287 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 296 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 412 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:25:41.174Z | false | 21 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:25:41.174Z | false | 20 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:25:41.174Z | false | 26 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 20 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 23 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 19 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 18 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 20 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:25:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:25:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:25:00.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:25:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:25:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:25:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 38 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 61 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 81 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T00:25:31.906Z | false | 68 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T00:25:31.546Z | false | 25 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T00:25:32.252Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T00:25:31.546Z | false | 26 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:05:31.484Z | false | 22 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:05:31.484Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:05:31.484Z | false | 19 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T00:25:31.546Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=no-tomorrow-prices&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 9 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=no-tomorrow-prices&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 15 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
