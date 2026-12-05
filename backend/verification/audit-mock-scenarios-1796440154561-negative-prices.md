# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-negative-prices)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 59 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 13 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /health/ready | 200 | — | — | — | 43 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 375 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 184 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:45:55.322Z | false | 253 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:45:55.432Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 316 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:45:48.078Z | false | 13 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:45:48.078Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:45:48.078Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:45:54.444Z | false | 13 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:45:54.444Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:45:54.444Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 26 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 22 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:43:39.989Z | false | 41 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:45:56.259Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:45:56.273Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:45:56.289Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:45:33.727Z | false | 12 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:45:33.727Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:45:33.727Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:45:33.727Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:45:33.727Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:45:33.727Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 28 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 30 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 40 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 23 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 34 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:45:56.650Z | false | 28 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:45:32.005Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:45:56.697Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:45:30.180Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:45:30.180Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:45:30.180Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:45:33.727Z | false | 21 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:45:33.727Z | false | 20 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:45:33.727Z | false | 26 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 8 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:45:56.855Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:45:56.888Z | false | 74 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:45:56.949Z | false | 55 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:45:57.018Z | false | 64 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:45:57.080Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 25 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:45:31.517Z | false | 29 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 30 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:45:57.265Z | false | 35 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:45:57.329Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:45:44.432Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:45:31.479Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 183 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 107 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 122 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:45:57.792Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 377 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 316 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:45:58.742Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:45:59.025Z | false | 12 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:45:59.037Z | false | 12 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:45:59.049Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:45:59.061Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:45:59.075Z | false | 12 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:45:59.086Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:45:59.099Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 14 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:45:59.136Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 25 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:45:33.727Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:45:33.727Z | — | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:45:33.727Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:46:01.443Z | — | 10 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:46:01.443Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:46:01.443Z | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:46:01.443Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:46:01.651Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:46:01.651Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:46:01.651Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9vedkj0001igcws3tqmvlz | 200 | — | 2026-12-05T03:46:01.651Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vedeq0igbigbso504wcjs | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:46:04.518Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9vefr40igdigbs055e0pf5 | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vefr40igdigbs055e0pf5 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:46:06.324Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 197 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 134 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 183 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:46:07.527Z | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:46:07.527Z | — | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:46:07.527Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:45:30.180Z | false | 17 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:45:30.180Z | false | 16 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:45:30.180Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:46:08.741Z | — | 11 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:46:08.741Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:46:08.741Z | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:46:08.741Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9vej1h0ighigbs58koskmh | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 12 | 2026-12-05T03:44:50.957Z | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 12 | 2026-12-05T03:44:50.957Z | — | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/jobs | 200 | 12 | 2026-12-05T03:44:50.957Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/status | 200 | 12 | 2026-12-05T03:44:50.957Z | false | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 12 | 2026-12-05T03:44:50.957Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/status | 200 | 12 | 2026-12-05T03:44:50.957Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:46:09.466Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:45:45.081Z | true | 62 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:45:45.081Z | true | 65 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:45:45.081Z | true | 74 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:46:09.734Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 11 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:45:44.296Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:45:44.296Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:45:44.296Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:45:43.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:45:43.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:45:43.000Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:45:43.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:45:43.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:45:43.000Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:45:43.632Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:45:43.632Z | false | 27 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:45:43.632Z | false | 21 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:45:43.632Z | false | 51 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:45:45.108Z | false | 40 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:45:45.108Z | false | 40 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:45:45.108Z | false | 73 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:45:33.727Z | false | 13 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:45:33.727Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:45:33.727Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:45:44.432Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:45:44.432Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:45:44.432Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:45:44.432Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:45:44.432Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:45:44.432Z | false | 16 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:45:44.432Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:45:43.632Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:45:43.632Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:45:43.632Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:45:43.632Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:45:43.632Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:45:43.632Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:45:43.931Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:45:43.945Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:45:45.282Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796442000/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:46:10.968Z | — | 11 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:46:10.968Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:46:10.968Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:46:10.968Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:46:10.968Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vekrb0ih7igbs60b7rgcf | 200 | — | 2026-12-05T03:46:10.968Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:46:12.210Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:46:12.210Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:46:12.210Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/notifications/cmx9velpu0003igcwtsm4yss8/read | 200 | — | 2026-12-05T03:46:12.210Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:46:12.210Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 414 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=negative-prices | 200 | 1 | 2026-12-05T03:46:12.828Z | false | 41 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:46:14.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9ven3k0ih9igbsy91x5bxk | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:46:15.214Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:46:16.462Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:46:16.476Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:46:16.491Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:46:16.506Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:46:16.525Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:46:16.542Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:46:16.566Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:46:17.059Z | false | 35 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:46:17.665Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d41f1d1c-5c8c-4cbe-b263-9a9ff54c5548 | 200 | 0 | 2026-12-05T03:46:17.658Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/d41f1d1c-5c8c-4cbe-b263-9a9ff54c5548 | 200 | 0 | 2026-12-05T03:46:17.658Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/shelly/d41f1d1c-5c8c-4cbe-b263-9a9ff54c5548 | 200 | 0 | 2026-12-05T03:46:17.658Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/integrations/actions/125db751-918c-43cc-b8a9-f8267739fbbe | 200 | — | 2026-12-05T03:46:17.059Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/125db751-918c-43cc-b8a9-f8267739fbbe | 200 | — | 2026-12-05T03:46:17.059Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/integrations/actions/125db751-918c-43cc-b8a9-f8267739fbbe | 200 | — | 2026-12-05T03:46:17.059Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d41f1d1c-5c8c-4cbe-b263-9a9ff54c5548/switch | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/home | 200 | — | 2026-12-05T03:46:17.658Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/home | 200 | — | 2026-12-05T03:46:17.658Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/home | 200 | 2 | 2026-12-05T03:46:17.658Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/home/actions | 409 | — | — | — | 28 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:46:23.118Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9veo1a0ihaigbs67z356pu/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d41f1d1c-5c8c-4cbe-b263-9a9ff54c5548 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:46:26.147Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:46:26.147Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:46:26.147Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:46:26.147Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha | 200 | 0 | 2026-12-05T03:46:26.147Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha | 200 | 0 | 2026-12-05T03:46:26.147Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha | 200 | 1 | 2026-12-05T03:46:26.147Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/households/cmx9vewgy0ihcigbsvif3xuha | 200 | — | 2026-12-05T03:46:26.147Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/space | 200 | — | 2026-12-05T03:46:26.147Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/space | 200 | — | 2026-12-05T03:46:26.147Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/space | 200 | 0 | 2026-12-05T03:46:26.147Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/invites | 200 | 0 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/invites | 200 | 0 | 2026-12-05T03:46:26.825Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/invites | 202 | — | 2026-12-05T03:46:27.368Z | false | 16 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/lists | 201 | — | 2026-12-05T03:46:30.395Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/lists/cmx9vezqz0iheigbsx4cb5dtj | 200 | — | 2026-12-05T03:46:30.395Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/lists/cmx9vezqz0iheigbsx4cb5dtj/items | 201 | — | 2026-12-05T03:46:31.610Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/lists/cmx9vezqz0iheigbsx4cb5dtj/items/cmx9vf0oq0ihgigbsz5oi0n7h | 200 | — | 2026-12-05T03:46:31.610Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/notes | 201 | — | 2026-12-05T03:46:32.818Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/notes/cmx9vf1m90ihiigbs571kiykj | 200 | — | 2026-12-05T03:46:32.818Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/reminders | 201 | — | 2026-12-05T03:46:34.035Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/reminders/cmx9vf2k30ihkigbsvc5mwal4 | 200 | — | 2026-12-05T03:46:34.035Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:46:35.836Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/devices/cmx9vf3y30ihligbsdztu3j5o | 200 | — | 2026-12-05T03:46:26.147Z | false | 30 | pass | pass |
| GET /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/household | 200 | — | 2026-12-05T03:46:34.035Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/household | 200 | — | 2026-12-05T03:46:34.035Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/household | 200 | 1 | 2026-12-05T03:46:34.035Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/agenda | 200 | 0 | — | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/agenda | 200 | 0 | 2026-12-05T03:46:37.754Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vf3y30ihligbsdztu3j5o/household/actions | 200 | — | — | false | 33 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/devices/cmx9vf3y30ihligbsdztu3j5o | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:46:38.891Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:46:38.907Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:46:39.465Z | false | 28 | pass | pass |
| DELETE /api/v1/me/parcels/4cf47a05-7058-48e3-aef6-1d1668bd1ad8 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:46:40.102Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:46:40.128Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:46:40.685Z | false | 69 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 40 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 18 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/calendars/connections/fafcf411-e64a-4e9f-a729-18791d4f1f4f | 200 | — | 2026-12-05T03:46:40.685Z | false | 32 | pass | pass |
| POST /api/v1/me/calendars/connections/fafcf411-e64a-4e9f-a729-18791d4f1f4f/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/fafcf411-e64a-4e9f-a729-18791d4f1f4f | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/lists/cmx9vezqz0iheigbsx4cb5dtj/items/cmx9vf0oq0ihgigbsz5oi0n7h | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/lists/cmx9vezqz0iheigbsx4cb5dtj | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/notes/cmx9vf1m90ihiigbs571kiykj | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha/reminders/cmx9vf2k30ihkigbsvc5mwal4 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9vewgy0ihcigbsvif3xuha | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 79 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 75 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 82 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:46:48.242Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 73 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 76 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 73 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 78 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 71 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 76 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 129 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 129 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 131 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:46:49.342Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:46:49.358Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:46:49.419Z | false | 4 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:46:40.676Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:46:49.447Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 11 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 22 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:46:50.677Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:46:50.704Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:46:51.229Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 55 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:46:51.859Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 60 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:46:52.408Z | false | 23 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:46:52.408Z | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:46:52.408Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/30a40877-edec-49ec-b5e1-f98cd84d24a0 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:46:54.226Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:46:54.226Z | false | 7 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:46:54.226Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:46:54.226Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9vfi4y0iihigbsel0zz8xt/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 18 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 19 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9veauy0ig1igbs4thlktsq | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9veauy0ig1igbs4thlktsq | 200 | — | — | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9veauy0ig1igbs4thlktsq | 200 | — | 2026-12-05T03:46:40.676Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-c041e41b9227a9a2877f | 200 | 1 | 2026-12-05T03:46:49.397Z | false | 16 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-c041e41b9227a9a2877f | 200 | 1 | 2026-12-05T03:46:49.397Z | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-c041e41b9227a9a2877f | 200 | 1 | 2026-12-05T03:46:49.397Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/admin/users/cmx9vfees0004igcw91grz4ci | 200 | — | 2026-12-05T03:46:49.397Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vfees0004igcw91grz4ci | 200 | — | 2026-12-05T03:46:49.397Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:46:56.100Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 44 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 17 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 19 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:44:50.957Z | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:44:50.957Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:44:50.957Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:46:57.248Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-05T03:46:57.259Z | false | 24 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-05T03:46:57.259Z | false | 20 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-05T03:46:57.259Z | false | 98 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9veauy0ig1igbs4thlktsq | 200 | 50 | 2026-12-05T03:46:57.407Z | false | 15 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9veauy0ig1igbs4thlktsq | 200 | 50 | 2026-12-05T03:46:57.421Z | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9veauy0ig1igbs4thlktsq | 200 | 50 | 2026-12-05T03:46:57.436Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 83 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:46:57.552Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:46:57.850Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 7 | 2026-12-05T03:44:44.262Z | false | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 7 | 2026-12-05T03:44:44.262Z | false | 16 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/experiments | 200 | 7 | 2026-12-05T03:44:44.262Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:46:59.670Z | false | 22 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vfmc60iksigbs0esu5nl2 | 200 | — | 2026-12-05T03:46:59.670Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vfmc60iksigbs0esu5nl2/results | 200 | 0 | 2026-12-05T03:46:59.670Z | false | 32 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vfmc60iksigbs0esu5nl2/results | 200 | 0 | 2026-12-05T03:46:59.670Z | false | 16 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/experiments/cmx9vfmc60iksigbs0esu5nl2/results | 200 | 0 | 2026-12-05T03:46:59.670Z | false | 20 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:47:00.408Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/experiments/cmx9vfmc60iksigbs0esu5nl2/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/experiments | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/experiments | 200 | 0 | — | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/experiments | 200 | 0 | 2026-12-05T03:47:00.934Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/experiments/cmx9vfmc60iksigbs0esu5nl2/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:47:01.541Z | false | 21 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/releases?version=0.0.0-audit.probe44ccf2b21efe79ef | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/releases?version=0.0.0-audit.probe44ccf2b21efe79ef | 200 | 0 | — | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/releases?version=0.0.0-audit.probe44ccf2b21efe79ef | 200 | 0 | 2026-12-05T03:47:02.159Z | false | 23 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/releases/cmx9vfo7s0il3igbs80d7hrv5/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/translations | 200 | 0 | — | false | 21 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 15 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:45:45.108Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:45:45.108Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/narration | 200 | — | — | false | 25 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 14 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:47:05.755Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:44:50.957Z | false | 24 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:44:50.957Z | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:44:50.957Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 13 | 2026-12-05T03:44:51.325Z | false | 22 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 13 | 2026-12-05T03:44:51.325Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 13 | 2026-12-05T03:44:51.325Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:47:06.346Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/analytics-settings | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/analytics-settings | 200 | — | — | false | 342 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/analytics-settings | 200 | — | 2026-12-05T03:46:49.974Z | false | 24 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/feedback | 201 | — | 2026-12-05T03:47:07.554Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/feature-flags | 200 | 49 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/feature-flags | 200 | 49 | 2026-12-05T03:47:00.374Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9veauy0ig1igbs4thlktsq&paired=true&online=true | 200 | 1 | 2026-12-05T03:47:08.159Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9veauy0ig1igbs4thlktsq&paired=true&online=true | 200 | 1 | 2026-12-05T03:47:08.159Z | false | 11 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9veauy0ig1igbs4thlktsq&paired=true&online=true | 200 | 1 | 2026-12-05T03:47:08.159Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5 | 200 | — | 2026-12-05T03:47:08.159Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5 | 200 | — | 2026-12-05T03:47:08.159Z | false | 14 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5 | 200 | — | 2026-12-05T03:47:08.159Z | false | 16 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:47:08.768Z | false | 18 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vftcv0im6igbsowmt4y6r | 200 | — | 2026-12-05T03:47:08.768Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vfkxm0ikjigbs3lk9vne5 | 200 | 1 | 2026-12-05T03:47:08.768Z | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vfkxm0ikjigbs3lk9vne5 | 200 | 1 | 2026-12-05T03:47:08.768Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vfkxm0ikjigbs3lk9vne5 | 200 | 1 | 2026-12-05T03:47:08.768Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9vftcv0im6igbsowmt4y6r | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:47:10.592Z | false | 23 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:47:10.592Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:47:10.592Z | false | 18 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:47:10.592Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/broadcasts | 200 | 1 | 2026-12-05T03:47:10.592Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/broadcasts | 200 | 1 | 2026-12-05T03:47:10.592Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/broadcasts | 200 | 1 | 2026-12-05T03:47:10.592Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9vfurj0imkigbs912qzlul | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vfeex0005igcwjrgzi5bs | 200 | — | 2026-12-05T03:47:11.798Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:47:11.798Z | false | 18 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:47:11.798Z | false | 23 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:47:11.798Z | false | 27 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9vfeex0005igcwjrgzi5bs | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:47:07.554Z | false | 21 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:47:07.554Z | false | 23 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:47:07.554Z | false | 24 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9vfef20007igcwvbjk19pz | 200 | — | 2026-12-05T03:46:49.406Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-consents | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-consents | 200 | 0 | — | false | 3 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-consents | 200 | 0 | 2026-12-05T03:47:13.025Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-consents | 201 | — | 2026-12-05T03:47:13.605Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 202 | — | 2026-12-05T03:47:14.214Z | false | 20 | pass | pass |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests/cmx9vfxk60ingigbsd0dn05ox/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests/cmx9vfxk60ingigbsd0dn05ox | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests/cmx9vfxk60ingigbsd0dn05ox | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-requests/cmx9vfxk60ingigbsd0dn05ox | 200 | 1 | 2026-12-05T03:47:14.214Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| DELETE /api/v1/me/devices/cmx9vfkxm0ikjigbs3lk9vne5/log-consents/cmx9vfx380incigbsv2wodw6o | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 34 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 27 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 101 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 15 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:47:15.739Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 19 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:47:15.805Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:47:15.839Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:47:15.862Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 16 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:45:43.632Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:47:15.921Z | false | 5 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:47:15.945Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 48 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:47:22.717Z | false | 8 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 383 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 422 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:47:24.482Z | false | 399 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 11 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:47:25.747Z | — | 19 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:47:27.594Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:47:27.605Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:47:27.613Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:47:27.623Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/images/333f8c89-4c3a-418c-8bed-f9a3b4fb24ed | 200 | — | 2026-12-05T03:47:28.191Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/333f8c89-4c3a-418c-8bed-f9a3b4fb24ed/url | 200 | — | 2026-12-05T03:47:28.191Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=333f8c89-4c3a-418c-8bed-f9a3b4fb24ed&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=333f8c89-4c3a-418c-8bed-f9a3b4fb24ed&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:47:28.191Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=333f8c89-4c3a-418c-8bed-f9a3b4fb24ed&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:47:28.191Z | false | 12 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/img/info?assetId=333f8c89-4c3a-418c-8bed-f9a3b4fb24ed&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:47:28.191Z | false | 15 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/me/images/333f8c89-4c3a-418c-8bed-f9a3b4fb24ed/url | 200 | — | 2026-12-05T03:47:28.191Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=333f8c89-4c3a-418c-8bed-f9a3b4fb24ed&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/images | 200 | 1 | 2026-12-05T03:47:29.445Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/images | 200 | 1 | 2026-12-05T03:47:29.453Z | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/images | 200 | 1 | 2026-12-05T03:47:29.463Z | false | 10 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/images/333f8c89-4c3a-418c-8bed-f9a3b4fb24ed/url | 200 | — | 2026-12-05T03:47:28.191Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/333f8c89-4c3a-418c-8bed-f9a3b4fb24ed | 204 | — | — | — | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:47:31.239Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/status | 200 | — | 2026-12-05T03:47:25.747Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/status | 200 | — | 2026-12-05T03:47:25.747Z | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/status | 200 | — | 2026-12-05T03:47:25.747Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:47:25.747Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:47:25.747Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:47:25.747Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| PATCH /api/v1/me/devices/cmx9vg6gj0inxigbs546tie8z | 200 | — | 2026-12-05T03:47:25.747Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/display-settings | 200 | 11 | 2026-12-05T03:47:26.974Z | false | 7 | pass | pass · Selected negative-prices state; canonical response. |
| PUT /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/feed | 200 | 87 | 2026-12-05T03:47:32.488Z | false | 585 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/feed | 200 | 87 | 2026-12-05T03:47:33.072Z | false | 515 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/feed | 200 | 87 | 2026-12-05T03:47:33.072Z | false | 434 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/events | 202 | — | — | — | 105 | pass | pass |
| POST /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:47:34.741Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:47:34.741Z | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:47:34.741Z | false | 18 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/actions | 201 | — | 2026-12-05T03:47:35.339Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/actions | 200 | 1 | 2026-12-05T03:47:35.339Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/actions | 200 | 1 | 2026-12-05T03:47:35.339Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/actions | 200 | 1 | 2026-12-05T03:47:35.339Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/actions/cmx9vgduz0io7igbsqvkqc9q7/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/devices/cmx9vg6gj0inxigbs546tie8z/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:47:35.975Z | false | 12 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 16 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 19 | pass | pass · Selected negative-prices state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 13 | pass | pass · Unchanged active state. |
| GET /api/v1/s/_vfUhnDGZpln | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 59 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 52 | pass | pass · Selected negative-prices state; native response. |
| DELETE /api/v1/me/devices/cmx9vg6gj0inxigbs546tie8z | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 326 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 313 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 306 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 425 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:45:45.108Z | false | 21 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:45:45.108Z | false | 20 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:45:45.108Z | false | 28 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 23 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 22 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:09:33.242Z | false | 23 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:09:33.242Z | false | 22 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:45:00.000Z | false | 5 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:45:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:45:00.000Z | false | 10 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:45:00.000Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 36 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 59 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 57 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:45:34.206Z | false | 61 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 27 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:45:33.807Z | false | 27 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:45:34.625Z | false | 14 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 31 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:45:33.807Z | false | 42 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:25:33.727Z | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:25:33.727Z | false | 15 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:25:33.727Z | false | 17 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:45:33.807Z | false | 9 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass · Selected negative-prices state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 13 | pass | pass · Selected negative-prices state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 12 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=negative-prices | 200 | 1 | 2026-12-05T03:47:43.398Z | false | 39 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 12 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=negative-prices | 200 | 1 | 2026-12-05T03:47:43.398Z | false | 7 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
