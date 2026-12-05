# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-no-tomorrow-prices)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 47 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 175 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 157 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:48:10.155Z | false | 243 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:48:10.259Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:48:03.595Z | false | 17 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:48:03.595Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:48:03.595Z | false | 30 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:48:09.507Z | false | 18 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:48:09.507Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:48:09.507Z | false | 22 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 31 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 29 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 40 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 9 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 19 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:48:11.147Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:48:11.163Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:48:11.182Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:47:48.916Z | false | 13 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:47:48.916Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:47:48.916Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:47:48.916Z | false | 10 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:47:48.916Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:47:48.916Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 29 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 42 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | 2026-12-05T03:48:11.438Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:48:11.523Z | false | 32 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:47:47.008Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:48:11.583Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:47:45.233Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:47:45.233Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:47:45.233Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:47:48.916Z | false | 25 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:47:48.916Z | false | 22 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:47:48.916Z | false | 29 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:48:11.758Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:48:11.794Z | false | 77 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:48:11.854Z | false | 53 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:48:11.928Z | false | 69 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:48:11.992Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 26 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:47:46.560Z | false | 32 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:48:12.179Z | false | 33 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:48:12.247Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:48:00.721Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:47:46.524Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 111 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 108 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 113 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:48:12.632Z | false | 3 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 355 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 315 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:48:13.578Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:48:13.863Z | false | 11 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:48:13.874Z | false | 11 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:48:13.886Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:48:13.898Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:48:13.911Z | false | 12 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:48:13.923Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:48:13.936Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:48:13.975Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:47:48.916Z | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:47:48.916Z | — | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:47:48.916Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:48:16.306Z | — | 10 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:48:16.306Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:48:16.306Z | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:48:16.306Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:48:16.478Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:48:16.478Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:48:16.478Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9vh9lq0001igu4c60c2zh8 | 200 | — | 2026-12-05T03:48:16.478Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vh9gy0l4digbs2smfpqug | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:48:19.367Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9vhbsx0l4figbszfh32600 | 200 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vhbsx0l4figbszfh32600 | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:48:21.179Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 193 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 102 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 155 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:48:22.376Z | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:48:22.376Z | — | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:48:22.376Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:47:45.233Z | false | 21 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:47:45.233Z | false | 21 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:47:45.233Z | false | 21 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:48:23.589Z | — | 11 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:48:23.589Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:48:23.589Z | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:48:23.589Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9vhf380l4jigbs3zi0b025 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 14 | 2026-12-05T03:47:06.371Z | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 14 | 2026-12-05T03:47:06.371Z | — | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/jobs | 200 | 14 | 2026-12-05T03:47:06.371Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/status | 200 | 14 | 2026-12-05T03:47:06.371Z | false | 11 | pass | pass |
| GET /api/v1/admin/status | 200 | 14 | 2026-12-05T03:47:06.371Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/status | 200 | 14 | 2026-12-05T03:47:06.371Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:48:24.310Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 40 | pass | pass |
| GET /metrics | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:48:01.318Z | true | 75 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:48:01.318Z | true | 73 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:48:01.318Z | true | 74 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:48:24.615Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 13 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 11 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:48:00.557Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:48:00.557Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:48:00.557Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:47:59.789Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:47:59.789Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:47:59.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:47:59.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:47:59.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:47:59.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:47:59.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:47:59.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:47:59.789Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:47:59.789Z | false | 30 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:47:59.789Z | false | 23 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:47:59.789Z | false | 55 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:48:01.342Z | false | 48 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:48:01.342Z | false | 47 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:48:01.342Z | false | 75 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:47:48.916Z | false | 16 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:47:48.916Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:47:48.916Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:48:00.721Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 39 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:48:00.721Z | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:48:00.721Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:48:00.721Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:48:00.721Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:48:00.721Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:48:00.721Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:47:59.789Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:47:59.789Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:47:59.789Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:47:59.789Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:47:59.789Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:47:59.789Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:48:00.053Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:48:00.078Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:48:01.483Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796442000/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:48:26.055Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:48:26.055Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:48:26.055Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:48:26.055Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:48:26.055Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vhgzr0l59igbs8g3ozadd | 200 | — | 2026-12-05T03:48:26.055Z | — | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:48:27.302Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:48:27.302Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:48:27.302Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/notifications/cmx9vhhye0003igu4jvbgsqho/read | 200 | — | 2026-12-05T03:48:27.302Z | — | 14 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:48:27.302Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 483 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=no-tomorrow-prices&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 14 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:48:29.076Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vhjbn0l5bigbsj0l4dna9 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:48:30.281Z | — | 19 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:48:31.523Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:48:31.538Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:48:31.554Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:48:31.569Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:48:31.585Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:48:31.601Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:48:31.628Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:48:32.116Z | false | 36 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:48:32.724Z | false | 28 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/ccb11cad-f6ef-48bb-9274-d49a20f7bb41 | 200 | 0 | 2026-12-05T03:48:32.717Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/ccb11cad-f6ef-48bb-9274-d49a20f7bb41 | 200 | 0 | 2026-12-05T03:48:32.717Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/shelly/ccb11cad-f6ef-48bb-9274-d49a20f7bb41 | 200 | 0 | 2026-12-05T03:48:32.717Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/integrations/actions/faacb76a-8e7a-4a13-9cc6-2d63ab6b1e87 | 200 | — | 2026-12-05T03:48:32.116Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/faacb76a-8e7a-4a13-9cc6-2d63ab6b1e87 | 200 | — | 2026-12-05T03:48:32.116Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/integrations/actions/faacb76a-8e7a-4a13-9cc6-2d63ab6b1e87 | 200 | — | 2026-12-05T03:48:32.116Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/ccb11cad-f6ef-48bb-9274-d49a20f7bb41/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/home | 200 | — | 2026-12-05T03:48:32.717Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/home | 200 | — | 2026-12-05T03:48:32.717Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/home | 200 | 2 | 2026-12-05T03:48:32.717Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:48:38.148Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/home-commands/claim | 200 | — | — | false | 14 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vhk950l5cigbseu6m8rha/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/ccb11cad-f6ef-48bb-9274-d49a20f7bb41 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:48:41.189Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:48:41.189Z | false | 10 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:48:41.189Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:48:41.189Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8 | 200 | 0 | 2026-12-05T03:48:41.189Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8 | 200 | 0 | 2026-12-05T03:48:41.189Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8 | 200 | 1 | 2026-12-05T03:48:41.189Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/households/cmx9vhso50l5eigbs90qhq4w8 | 200 | — | 2026-12-05T03:48:41.189Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/space | 200 | — | 2026-12-05T03:48:41.189Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/space | 200 | — | 2026-12-05T03:48:41.189Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/space | 200 | 0 | 2026-12-05T03:48:41.189Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/invites | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/invites | 200 | 0 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/invites | 200 | 0 | 2026-12-05T03:48:41.901Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/invites | 202 | — | 2026-12-05T03:48:42.402Z | false | 18 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/lists | 201 | — | 2026-12-05T03:48:45.440Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/lists/cmx9vhvy80l5gigbsxsahxm5h | 200 | — | 2026-12-05T03:48:45.440Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/lists/cmx9vhvy80l5gigbsxsahxm5h/items | 201 | — | 2026-12-05T03:48:46.657Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/lists/cmx9vhvy80l5gigbsxsahxm5h/items/cmx9vhww10l5iigbsenb6egqy | 200 | — | 2026-12-05T03:48:46.657Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/notes | 201 | — | 2026-12-05T03:48:47.865Z | false | 23 | pass | pass |
| PATCH /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/notes/cmx9vhxtl0l5kigbserazpzla | 200 | — | 2026-12-05T03:48:47.865Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/reminders | 201 | — | 2026-12-05T03:48:49.086Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/reminders/cmx9vhyrh0l5migbsz4vt0z9b | 200 | — | 2026-12-05T03:48:49.086Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:48:50.914Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/devices/cmx9vi0690l5nigbsoqydxq8p | 200 | — | 2026-12-05T03:48:41.189Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/household | 200 | — | 2026-12-05T03:48:49.086Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/household | 200 | — | 2026-12-05T03:48:49.086Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/household | 200 | 1 | 2026-12-05T03:48:49.086Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/agenda | 200 | 0 | — | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/agenda | 200 | 0 | 2026-12-05T03:48:52.847Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vi0690l5nigbsoqydxq8p/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/devices/cmx9vi0690l5nigbsoqydxq8p | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:48:53.970Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:48:53.986Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:48:54.545Z | false | 30 | pass | pass |
| DELETE /api/v1/me/parcels/fc848e25-c632-4538-930b-3beb52ceac83 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:48:55.170Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:48:55.201Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:48:55.750Z | false | 70 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 34 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/calendars/connections/d05f9ed5-f7c6-4bd6-bb3b-1f75f9d1c11a | 200 | — | 2026-12-05T03:48:55.750Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/d05f9ed5-f7c6-4bd6-bb3b-1f75f9d1c11a/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d05f9ed5-f7c6-4bd6-bb3b-1f75f9d1c11a | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/lists/cmx9vhvy80l5gigbsxsahxm5h/items/cmx9vhww10l5iigbsenb6egqy | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/lists/cmx9vhvy80l5gigbsxsahxm5h | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/notes/cmx9vhxtl0l5kigbserazpzla | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8/reminders/cmx9vhyrh0l5migbsz4vt0z9b | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9vhso50l5eigbs90qhq4w8 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 41 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 48 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:49:03.239Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 41 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 47 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 41 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 45 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 85 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 53 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 53 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 143 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 87 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 87 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:49:04.146Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:49:04.167Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:49:04.243Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:48:55.741Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:49:04.275Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 10 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 22 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:49:05.472Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:49:05.500Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:49:06.031Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:49:06.642Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 37 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:49:07.224Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:49:07.224Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:49:07.224Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/5393a652-c7d9-4729-beed-23b32d9e28fe | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:49:09.049Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:49:09.049Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:49:09.049Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:49:09.049Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9vie600l6jigbsz4vjudj2/label | 200 | — | — | false | 17 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 14 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 19 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vh6w00l43igbsxg3auw7p | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vh6w00l43igbsxg3auw7p | 200 | — | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vh6w00l43igbsxg3auw7p | 200 | — | 2026-12-05T03:48:55.741Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-75d0c3b757674211719e | 200 | 1 | 2026-12-05T03:49:04.215Z | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-75d0c3b757674211719e | 200 | 1 | 2026-12-05T03:49:04.215Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-75d0c3b757674211719e | 200 | 1 | 2026-12-05T03:49:04.215Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/admin/users/cmx9viafq0004igu46ycwcwha | 200 | — | 2026-12-05T03:49:04.215Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/users/cmx9viafq0004igu46ycwcwha | 200 | — | 2026-12-05T03:49:04.215Z | false | 16 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 15 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:49:10.938Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 35 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 10 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 10 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:47:06.371Z | false | 14 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:47:06.371Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:47:06.371Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:49:12.094Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-05T03:49:12.104Z | false | 22 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-05T03:49:12.104Z | false | 19 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-05T03:49:12.104Z | false | 24 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vh6w00l43igbsxg3auw7p | 200 | 50 | 2026-12-05T03:49:12.173Z | false | 17 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vh6w00l43igbsxg3auw7p | 200 | 50 | 2026-12-05T03:49:12.188Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vh6w00l43igbsxg3auw7p | 200 | 50 | 2026-12-05T03:49:12.202Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:49:12.245Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:49:12.693Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 8 | 2026-12-05T03:46:59.670Z | false | 15 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 8 | 2026-12-05T03:46:59.670Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/experiments | 200 | 8 | 2026-12-05T03:46:59.670Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:49:14.519Z | false | 21 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9viidz0l8uigbsqeo9igm7 | 200 | — | 2026-12-05T03:49:14.519Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9viidz0l8uigbsqeo9igm7/results | 200 | 0 | 2026-12-05T03:49:14.519Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9viidz0l8uigbsqeo9igm7/results | 200 | 0 | 2026-12-05T03:49:14.519Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/experiments/cmx9viidz0l8uigbsqeo9igm7/results | 200 | 0 | 2026-12-05T03:49:14.519Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:49:15.235Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/experiments/cmx9viidz0l8uigbsqeo9igm7/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/experiments | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/experiments | 200 | 0 | — | false | 15 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/experiments | 200 | 0 | 2026-12-05T03:49:15.780Z | false | 20 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/experiments/cmx9viidz0l8uigbsqeo9igm7/events | 202 | — | — | false | 13 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:49:16.364Z | false | 21 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/releases?version=0.0.0-audit.probeee6086c905b29efb | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/releases?version=0.0.0-audit.probeee6086c905b29efb | 200 | 0 | — | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/releases?version=0.0.0-audit.probeee6086c905b29efb | 200 | 0 | 2026-12-05T03:49:16.988Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/releases/cmx9vik980l95igbszvwxoeba/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/translations | 200 | 0 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:48:01.342Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 20 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:48:01.342Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/story-summary | 404 | — | — | — | 20 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 12 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:49:20.582Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:47:06.371Z | false | 23 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:47:06.371Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:47:06.371Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 15 | 2026-12-05T03:47:06.723Z | false | 22 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 15 | 2026-12-05T03:47:06.723Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 15 | 2026-12-05T03:47:06.723Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:49:21.183Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/analytics-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/analytics-settings | 200 | — | — | false | 351 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/analytics-settings | 200 | — | 2026-12-05T03:49:04.783Z | false | 28 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/feedback | 201 | — | 2026-12-05T03:49:22.397Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/feature-flags | 200 | 49 | 2026-12-05T03:49:15.205Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vh6w00l43igbsxg3auw7p&paired=true&online=true | 200 | 1 | 2026-12-05T03:49:22.994Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vh6w00l43igbsxg3auw7p&paired=true&online=true | 200 | 1 | 2026-12-05T03:49:22.994Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9vh6w00l43igbsxg3auw7p&paired=true&online=true | 200 | 1 | 2026-12-05T03:49:22.994Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6 | 200 | — | 2026-12-05T03:49:22.994Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6 | 200 | — | 2026-12-05T03:49:22.994Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6 | 200 | — | 2026-12-05T03:49:22.994Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:49:23.601Z | false | 18 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vipe80la8igbspausrar9 | 200 | — | 2026-12-05T03:49:23.601Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vigz90l8ligbslig8sqb6 | 200 | 1 | 2026-12-05T03:49:23.601Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vigz90l8ligbslig8sqb6 | 200 | 1 | 2026-12-05T03:49:23.601Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vigz90l8ligbslig8sqb6 | 200 | 1 | 2026-12-05T03:49:23.601Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9vipe80la8igbspausrar9 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:49:25.419Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:49:25.419Z | false | 14 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:49:25.419Z | false | 22 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:49:25.419Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/broadcasts | 200 | 1 | 2026-12-05T03:49:25.419Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/broadcasts | 200 | 1 | 2026-12-05T03:49:25.419Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/broadcasts | 200 | 1 | 2026-12-05T03:49:25.419Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9viqsr0lamigbsxmsgdllx | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9viafx0005igu44u8niwta | 200 | — | 2026-12-05T03:49:26.630Z | false | 25 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:49:26.630Z | false | 19 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:49:26.630Z | false | 24 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:49:26.630Z | false | 24 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9viafx0005igu44u8niwta | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:49:22.397Z | false | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:49:22.397Z | false | 27 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:49:22.397Z | false | 26 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9viag40007igu4xjktnrn3 | 200 | — | 2026-12-05T03:49:04.229Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9vigz90l8ligbslig8sqb6/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9vigz90l8ligbslig8sqb6/log-consents | 200 | 0 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/devices/cmx9vigz90l8ligbslig8sqb6/log-consents | 200 | 0 | 2026-12-05T03:49:27.871Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/devices/cmx9vigz90l8ligbslig8sqb6/log-consents | 201 | — | 2026-12-05T03:49:28.443Z | false | 11 | pass | pass |
| POST /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 202 | — | 2026-12-05T03:49:29.055Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/log-requests | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vigz90l8ligbslig8sqb6/log-requests/cmx9vitlq0lbiigbsk4ce4hyw/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests/cmx9vitlq0lbiigbsk4ce4hyw | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests/cmx9vitlq0lbiigbsk4ce4hyw | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices/cmx9vigz90l8ligbslig8sqb6/log-requests/cmx9vitlq0lbiigbsk4ce4hyw | 200 | 1 | 2026-12-05T03:49:29.055Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| DELETE /api/v1/me/devices/cmx9vigz90l8ligbslig8sqb6/log-consents/cmx9vit4r0lbeigbseem8k3ab | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 44 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 121 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 12 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:49:30.656Z | false | 18 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 21 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:49:30.722Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:49:30.748Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:49:30.766Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:47:59.789Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:49:30.821Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:49:30.857Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 34 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 32 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:49:37.588Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 376 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 392 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:49:39.293Z | false | 379 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 26 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 10 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:49:40.578Z | — | 15 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:49:42.409Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:49:42.420Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:49:42.426Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:49:42.435Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/images/29445add-6fce-4068-a63d-514e4d90e78b | 200 | — | 2026-12-05T03:49:43.004Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/29445add-6fce-4068-a63d-514e4d90e78b/url | 200 | — | 2026-12-05T03:49:43.004Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=29445add-6fce-4068-a63d-514e4d90e78b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=29445add-6fce-4068-a63d-514e4d90e78b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:49:43.004Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=29445add-6fce-4068-a63d-514e4d90e78b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:49:43.004Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/img/info?assetId=29445add-6fce-4068-a63d-514e4d90e78b&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:49:43.004Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/me/images/29445add-6fce-4068-a63d-514e4d90e78b/url | 200 | — | 2026-12-05T03:49:43.004Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=29445add-6fce-4068-a63d-514e4d90e78b&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/images | 200 | 1 | 2026-12-05T03:49:44.246Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/images | 200 | 1 | 2026-12-05T03:49:44.253Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/images | 200 | 1 | 2026-12-05T03:49:44.264Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/images/29445add-6fce-4068-a63d-514e4d90e78b/url | 200 | — | 2026-12-05T03:49:43.004Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/29445add-6fce-4068-a63d-514e4d90e78b | 204 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:49:46.032Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/status | 200 | — | 2026-12-05T03:49:40.578Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/status | 200 | — | 2026-12-05T03:49:40.578Z | — | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/status | 200 | — | 2026-12-05T03:49:40.578Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:49:40.578Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:49:40.578Z | false | 4 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:49:40.578Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PATCH /api/v1/me/devices/cmx9vj2ht0lbzigbskekhvdbw | 200 | — | 2026-12-05T03:49:40.578Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/display-settings | 200 | 11 | 2026-12-05T03:49:41.792Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| PUT /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/display-settings | 200 | 11 | — | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/feed | 200 | 87 | 2026-12-05T03:49:47.276Z | false | 574 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/feed | 200 | 87 | 2026-12-05T03:49:47.853Z | false | 548 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/feed | 200 | 87 | 2026-12-05T03:49:47.853Z | false | 371 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/events | 202 | — | — | — | 101 | pass | pass |
| POST /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:49:49.500Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:49:49.500Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:49:49.500Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/actions | 201 | — | 2026-12-05T03:49:50.104Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/actions | 200 | 1 | 2026-12-05T03:49:50.104Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/actions | 200 | 1 | 2026-12-05T03:49:50.104Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/actions | 200 | 1 | 2026-12-05T03:49:50.104Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/actions/cmx9vj9ug0lc9igbsawqeotq6/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/devices/cmx9vj2ht0lbzigbskekhvdbw/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:49:50.734Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 11 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 8 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 10 | pass | pass · Unchanged active state. |
| GET /api/v1/s/fkSGbbnuYq8h | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 55 | pass | pass · Selected no-tomorrow-prices state; native response. |
| DELETE /api/v1/me/devices/cmx9vj2ht0lbzigbskekhvdbw | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 328 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 315 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 325 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 576 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:48:01.342Z | false | 25 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:48:01.342Z | false | 26 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:48:01.342Z | false | 30 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 28 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 23 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 26 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 24 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 24 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:47:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:47:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:47:00.000Z | false | 10 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:47:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:47:00.000Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:47:00.000Z | false | 16 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 41 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 64 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 59 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:47:49.475Z | false | 63 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 29 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:47:49.006Z | false | 28 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:47:49.937Z | false | 14 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 29 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:47:49.006Z | false | 29 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:27:48.916Z | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:27:48.916Z | false | 15 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:27:48.916Z | false | 17 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:47:49.006Z | false | 8 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass · Selected no-tomorrow-prices state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 12 | pass | pass · Selected no-tomorrow-prices state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=no-tomorrow-prices&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 10 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 12 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=no-tomorrow-prices&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 10 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
