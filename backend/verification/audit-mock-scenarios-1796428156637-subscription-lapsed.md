# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-subscription-lapsed)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 48 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /health/ready | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 150 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 149 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T00:29:56.023Z | false | 217 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 1 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T00:29:56.111Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 279 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:29:50.792Z | false | 12 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:29:50.792Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:29:50.792Z | false | 18 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:29:55.436Z | false | 13 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:29:55.436Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:29:55.436Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T00:29:56.809Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T00:29:56.820Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-05T00:29:56.830Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:29:39.423Z | false | 12 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:29:39.423Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:29:39.423Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:29:39.423Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:29:39.423Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:29:39.423Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 31 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 21 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 27 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 21 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:29:57.141Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T00:29:37.809Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:29:57.183Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:29:36.077Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:29:36.077Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:29:36.077Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:29:39.423Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:29:39.423Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:29:39.423Z | false | 26 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:29:57.326Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:29:36.077Z | false | 29 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:29:36.077Z | false | 12 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:29:36.077Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:29:57.407Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T00:29:37.357Z | false | 25 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:29:57.565Z | false | 29 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:29:57.618Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T00:29:48.457Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T00:29:37.323Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 99 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 98 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 96 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:29:57.951Z | false | 3 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 316 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 275 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:29:58.852Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 12 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:29:58.886Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 35 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:29:39.423Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:29:39.423Z | — | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:29:39.423Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:30:00.986Z | — | 10 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:30:00.986Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:30:00.986Z | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:30:00.986Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:30:01.173Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:30:01.173Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:30:01.173Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9oeb4l0001igfc86nk4hz7 | 200 | — | 2026-12-05T00:30:01.173Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9oeazd0qdrigpwwowd2glz | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:30:04.063Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9oedbq0qdtigpwe2p26227 | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9oedbq0qdtigpwe2p26227 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:30:05.860Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 217 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 36 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 81 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:30:07.058Z | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:30:07.058Z | — | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:30:07.058Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:29:36.077Z | false | 18 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:29:36.077Z | false | 16 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:29:36.077Z | false | 19 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:30:08.269Z | — | 11 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:30:08.269Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:30:08.269Z | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:30:08.269Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9oeglo0qdxigpwiwf038az | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 18 | 2026-12-05T00:29:02.250Z | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 18 | 2026-12-05T00:29:02.250Z | — | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/jobs | 200 | 18 | 2026-12-05T00:29:02.250Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/status | 200 | 18 | 2026-12-05T00:29:02.250Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 18 | 2026-12-05T00:29:02.250Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/status | 200 | 18 | 2026-12-05T00:29:02.250Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:30:08.981Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:29:48.879Z | true | 62 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:29:48.879Z | true | 63 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:29:48.879Z | true | 80 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:30:09.256Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 10 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 8 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 9 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 19 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:29:48.348Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:29:48.348Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:29:48.348Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:29:47.796Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:29:47.796Z | false | 17 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:29:47.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:29:47.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:29:47.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:29:47.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:29:47.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:29:47.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 16 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T00:29:47.796Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:29:47.796Z | false | 30 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:29:47.796Z | false | 23 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T00:29:47.796Z | false | 52 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:29:48.897Z | false | 58 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:29:48.897Z | false | 53 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T00:29:48.897Z | false | 82 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:29:39.423Z | false | 16 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:29:39.423Z | false | 13 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:29:39.423Z | false | 17 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T00:29:48.457Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:29:48.457Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:29:48.457Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T00:29:48.457Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:30:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:30:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:29:48.457Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:29:48.457Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:29:48.457Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:29:47.796Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:29:47.796Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:29:47.796Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:29:47.796Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:29:47.796Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:29:47.796Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T00:29:48.003Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T00:29:48.015Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:29:48.996Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796430000/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:30:10.658Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:30:10.658Z | false | 6 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:30:10.658Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:30:10.658Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:30:10.658Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9oeig20qenigpwhn2zilqo | 200 | — | 2026-12-05T00:30:10.658Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:30:11.927Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:30:11.927Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:30:11.927Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/notifications/cmx9oejfb0003igfc5dpojwt2/read | 200 | — | 2026-12-05T00:30:11.927Z | — | 14 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:30:11.927Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 617 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=subscription-lapsed&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 20 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:30:13.708Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9oeksr0qepigpwjdxmauc6 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:30:14.919Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:30:16.162Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:30:16.175Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:30:16.190Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:30:16.204Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:30:16.223Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:30:16.241Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:30:16.265Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:30:16.755Z | false | 36 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:30:17.354Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/c69195b4-8a6d-44b9-a3ca-1bd98e8ba44c | 200 | 0 | 2026-12-05T00:30:17.346Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/c69195b4-8a6d-44b9-a3ca-1bd98e8ba44c | 200 | 0 | 2026-12-05T00:30:17.346Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/shelly/c69195b4-8a6d-44b9-a3ca-1bd98e8ba44c | 200 | 0 | 2026-12-05T00:30:17.346Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/actions/c1390526-3248-4562-af5b-a83d13e5fb50 | 200 | — | 2026-12-05T00:30:16.755Z | false | 3 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/c1390526-3248-4562-af5b-a83d13e5fb50 | 200 | — | 2026-12-05T00:30:16.755Z | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/actions/c1390526-3248-4562-af5b-a83d13e5fb50 | 200 | — | 2026-12-05T00:30:16.755Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/c69195b4-8a6d-44b9-a3ca-1bd98e8ba44c/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/home | 200 | — | 2026-12-05T00:30:17.346Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/home | 200 | — | 2026-12-05T00:30:17.346Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/home | 200 | 2 | 2026-12-05T00:30:17.346Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:30:22.817Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9oelqe0qeqigpwzooh0tqn/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/c69195b4-8a6d-44b9-a3ca-1bd98e8ba44c | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:30:25.850Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:30:25.850Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:30:25.850Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:30:25.850Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg | 200 | 0 | 2026-12-05T00:30:25.850Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg | 200 | 0 | 2026-12-05T00:30:25.850Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg | 200 | 1 | 2026-12-05T00:30:25.850Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/households/cmx9oeu620qesigpwrq1zsjlg | 200 | — | 2026-12-05T00:30:25.850Z | false | 24 | pass | pass |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/space | 200 | — | 2026-12-05T00:30:25.850Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/space | 200 | — | 2026-12-05T00:30:25.850Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/space | 200 | 0 | 2026-12-05T00:30:25.850Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/invites | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/invites | 200 | 0 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/invites | 200 | 0 | 2026-12-05T00:30:26.519Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/invites | 202 | — | 2026-12-05T00:30:27.062Z | false | 15 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/lists | 201 | — | 2026-12-05T00:30:30.091Z | false | 23 | pass | pass |
| PATCH /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/lists/cmx9oexfu0qeuigpwuoa3wd3g | 200 | — | 2026-12-05T00:30:30.091Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/lists/cmx9oexfu0qeuigpwuoa3wd3g/items | 201 | — | 2026-12-05T00:30:31.311Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/lists/cmx9oexfu0qeuigpwuoa3wd3g/items/cmx9oeydq0qewigpwcu2gsmip | 200 | — | 2026-12-05T00:30:31.311Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/notes | 201 | — | 2026-12-05T00:30:32.526Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/notes/cmx9oezbh0qeyigpwnaw4v58h | 200 | — | 2026-12-05T00:30:32.526Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/reminders | 201 | — | 2026-12-05T00:30:33.747Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/reminders/cmx9of09f0qf0igpwpcalzknm | 200 | — | 2026-12-05T00:30:33.747Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:30:35.555Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/devices/cmx9of1nm0qf1igpws0w9qp9l | 200 | — | 2026-12-05T00:30:25.850Z | false | 41 | pass | pass |
| GET /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/household | 200 | — | 2026-12-05T00:30:33.747Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/household | 200 | — | 2026-12-05T00:30:33.747Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/household | 200 | 1 | 2026-12-05T00:30:33.747Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/agenda | 200 | 0 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/agenda | 200 | 0 | 2026-12-05T00:30:37.478Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9of1nm0qf1igpws0w9qp9l/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/devices/cmx9of1nm0qf1igpws0w9qp9l | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:30:38.630Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:30:38.650Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:30:39.191Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/6559ec63-c730-4318-a7f1-183fd21191e4 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:30:39.831Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:30:39.865Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:30:40.410Z | false | 61 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 42 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 20 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/calendars/connections/331e43c1-5ee6-493c-93ff-afc2e7eb973b | 200 | — | 2026-12-05T00:30:40.410Z | false | 38 | pass | pass |
| POST /api/v1/me/calendars/connections/331e43c1-5ee6-493c-93ff-afc2e7eb973b/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/331e43c1-5ee6-493c-93ff-afc2e7eb973b | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/lists/cmx9oexfu0qeuigpwuoa3wd3g/items/cmx9oeydq0qewigpwcu2gsmip | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/lists/cmx9oexfu0qeuigpwuoa3wd3g | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/notes/cmx9oezbh0qeyigpwnaw4v58h | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg/reminders/cmx9of09f0qf0igpwpcalzknm | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9oeu620qesigpwrq1zsjlg | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 70 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 63 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 74 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:30:47.921Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 72 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 70 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 77 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 74 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 70 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 68 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 67 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 117 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 161 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 120 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:30:49.008Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:30:49.023Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:30:49.083Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:30:40.401Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:30:49.109Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 21 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:30:50.331Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:30:50.359Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:30:50.895Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:30:51.507Z | false | 3 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 44 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 22 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:30:52.079Z | false | 14 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:30:52.079Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:30:52.079Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/12e4b286-dbc7-4fc8-8dd1-0ae3abfea7e3 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:30:53.887Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:30:53.887Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:30:53.887Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:30:53.887Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9offsv0qfxigpwg7storyo/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 14 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9oe8uv0qdpigpwo88ciikm | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9oe8uv0qdpigpwo88ciikm | 200 | — | — | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9oe8uv0qdpigpwo88ciikm | 200 | — | 2026-12-05T00:30:40.401Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-e81b3cccb4f6a480cce6 | 200 | 1 | 2026-12-05T00:30:49.055Z | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-e81b3cccb4f6a480cce6 | 200 | 1 | 2026-12-05T00:30:49.055Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-e81b3cccb4f6a480cce6 | 200 | 1 | 2026-12-05T00:30:49.055Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/admin/users/cmx9ofc2m0004igfcyu0yo5sh | 200 | — | 2026-12-05T00:30:49.055Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ofc2m0004igfcyu0yo5sh | 200 | — | 2026-12-05T00:30:49.055Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 15 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:30:55.785Z | false | 19 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 43 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 19 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 17 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:29:02.250Z | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:29:02.250Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:29:02.250Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:30:56.952Z | false | 23 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-05T00:30:56.962Z | false | 21 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-05T00:30:56.962Z | false | 17 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-05T00:30:56.962Z | false | 22 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9oe8uv0qdpigpwo88ciikm | 200 | 50 | 2026-12-05T00:30:57.025Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9oe8uv0qdpigpwo88ciikm | 200 | 50 | 2026-12-05T00:30:57.036Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9oe8uv0qdpigpwo88ciikm | 200 | 50 | 2026-12-05T00:30:57.047Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:30:57.083Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:30:57.557Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 10 | 2026-12-05T00:28:55.563Z | false | 11 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 10 | 2026-12-05T00:28:55.563Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/experiments | 200 | 10 | 2026-12-05T00:28:55.563Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:30:59.396Z | false | 22 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ofk1w0qi8igpw1tyrbp6w | 200 | — | 2026-12-05T00:30:59.396Z | false | 30 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ofk1w0qi8igpw1tyrbp6w/results | 200 | 0 | 2026-12-05T00:30:59.396Z | false | 27 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ofk1w0qi8igpw1tyrbp6w/results | 200 | 0 | 2026-12-05T00:30:59.396Z | false | 14 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/experiments/cmx9ofk1w0qi8igpw1tyrbp6w/results | 200 | 0 | 2026-12-05T00:30:59.396Z | false | 26 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:31:00.123Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/experiments/cmx9ofk1w0qi8igpw1tyrbp6w/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/experiments | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/experiments | 200 | 0 | — | false | 20 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/experiments | 200 | 0 | 2026-12-05T00:31:00.654Z | false | 18 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/experiments/cmx9ofk1w0qi8igpw1tyrbp6w/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:31:01.233Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/releases?version=0.0.0-audit.probe9265ccc458dfc206 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/releases?version=0.0.0-audit.probe9265ccc458dfc206 | 200 | 0 | — | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/releases?version=0.0.0-audit.probe9265ccc458dfc206 | 200 | 0 | 2026-12-05T00:31:01.856Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/releases/cmx9oflwz0qijigpw557f0xys/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/translations | 200 | 0 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T00:29:48.897Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 8 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T00:29:48.897Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/narration | 200 | — | — | false | 32 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/coverage | 404 | — | — | — | 24 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/story-summary | 404 | — | — | — | 24 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 13 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:31:05.439Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:29:02.250Z | false | 25 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:29:02.250Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:29:02.250Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 19 | 2026-12-05T00:29:02.604Z | false | 21 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 19 | 2026-12-05T00:29:02.604Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 19 | 2026-12-05T00:29:02.604Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:31:06.032Z | false | 22 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/analytics-settings | 200 | — | — | false | 335 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/analytics-settings | 200 | — | 2026-12-05T00:30:49.640Z | false | 24 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/feedback | 201 | — | 2026-12-05T00:31:07.239Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/feature-flags | 200 | 49 | 2026-12-05T00:31:00.094Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9oe8uv0qdpigpwo88ciikm&paired=true&online=true | 200 | 1 | 2026-12-05T00:31:07.845Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9oe8uv0qdpigpwo88ciikm&paired=true&online=true | 200 | 1 | 2026-12-05T00:31:07.845Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9oe8uv0qdpigpwo88ciikm&paired=true&online=true | 200 | 1 | 2026-12-05T00:31:07.845Z | false | 18 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w | 200 | — | 2026-12-05T00:31:07.845Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w | 200 | — | 2026-12-05T00:31:07.845Z | false | 20 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w | 200 | — | 2026-12-05T00:31:07.845Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:31:08.468Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9ofr1w0qjmigpwnebnln64 | 200 | — | 2026-12-05T00:31:08.468Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ofimt0qhzigpwj91itv7w | 200 | 1 | 2026-12-05T00:31:08.468Z | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ofimt0qhzigpwj91itv7w | 200 | 1 | 2026-12-05T00:31:08.468Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ofimt0qhzigpwj91itv7w | 200 | 1 | 2026-12-05T00:31:08.468Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9ofr1w0qjmigpwnebnln64 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:31:10.284Z | false | 20 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:31:10.284Z | false | 11 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:31:10.284Z | false | 17 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:31:10.284Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/broadcasts | 200 | 1 | 2026-12-05T00:31:10.284Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/broadcasts | 200 | 1 | 2026-12-05T00:31:10.284Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/broadcasts | 200 | 1 | 2026-12-05T00:31:10.284Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9ofsgb0qk0igpwh0guwbfw | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ofc2s0005igfcn7mhxpwl | 200 | — | 2026-12-05T00:31:11.489Z | false | 22 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:31:11.489Z | false | 19 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:31:11.489Z | false | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:31:11.489Z | false | 21 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9ofc2s0005igfcn7mhxpwl | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:31:07.239Z | false | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:31:07.239Z | false | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:31:07.239Z | false | 21 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9ofc2x0007igfco734xj24 | 200 | — | 2026-12-05T00:30:49.065Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx9ofimt0qhzigpwj91itv7w/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9ofimt0qhzigpwj91itv7w/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/devices/cmx9ofimt0qhzigpwj91itv7w/log-consents | 200 | 0 | 2026-12-05T00:31:12.717Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/devices/cmx9ofimt0qhzigpwj91itv7w/log-consents | 201 | — | 2026-12-05T00:31:13.287Z | false | 12 | pass | pass |
| POST /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 202 | — | 2026-12-05T00:31:13.902Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests/cmx9ofv8u0qkwigpwaek2nb7e/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests/cmx9ofv8u0qkwigpwaek2nb7e | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests/cmx9ofv8u0qkwigpwaek2nb7e | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices/cmx9ofimt0qhzigpwj91itv7w/log-requests/cmx9ofv8u0qkwigpwaek2nb7e | 200 | 1 | 2026-12-05T00:31:13.902Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/devices/cmx9ofimt0qhzigpwj91itv7w/log-consents/cmx9ofurr0qksigpwol4dif2f | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 29 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 30 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 113 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 15 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:31:15.440Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 17 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:31:15.499Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:31:15.520Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:31:15.536Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T00:29:47.796Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:31:15.576Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:31:15.598Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 34 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:31:22.426Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 349 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 358 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:31:24.097Z | false | 392 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 25 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:31:25.390Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/status | 200 | — | 2026-12-05T00:31:25.390Z | — | 8 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/status | 200 | — | 2026-12-05T00:31:25.390Z | — | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/status | 200 | — | 2026-12-05T00:31:25.390Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:31:25.390Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:31:25.390Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:31:25.390Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/devices/cmx9og43y0qldigpw71kcjvtu | 200 | — | 2026-12-05T00:31:25.390Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/display-settings | 200 | 11 | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/display-settings | 200 | 11 | 2026-12-05T00:31:26.590Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/display-settings | 200 | 11 | — | — | 23 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/feed | 200 | 87 | 2026-12-05T00:31:27.827Z | false | 558 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/feed | 200 | 87 | 2026-12-05T00:31:27.827Z | false | 93 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/feed | 200 | 87 | 2026-12-05T00:31:27.827Z | false | 284 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/events | 202 | — | — | — | 53 | pass | pass |
| POST /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:31:29.483Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:31:29.483Z | false | 13 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:31:29.483Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/actions | 201 | — | 2026-12-05T00:31:30.084Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/actions | 200 | 1 | 2026-12-05T00:31:30.084Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/actions | 200 | 1 | 2026-12-05T00:31:30.084Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/actions | 200 | 1 | 2026-12-05T00:31:30.084Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/actions/cmx9og7qb0qlligpwwosg9fxi/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9og43y0qldigpw71kcjvtu/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:31:30.717Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 16 | pass | pass · Unchanged active state. |
| GET /api/v1/s/6-q-mP9olbty | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 44 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 41 | pass | pass · Selected subscription-lapsed state; native response. |
| DELETE /api/v1/me/devices/cmx9og43y0qldigpw71kcjvtu | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 293 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 295 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 485 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:29:48.897Z | false | 39 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:29:48.897Z | false | 86 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:29:48.897Z | false | 33 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 32 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 24 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-05T00:27:43.854Z | false | 27 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 23 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 21 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-05T00:27:43.854Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:29:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:29:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:29:00.000Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:29:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:29:00.000Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:29:00.000Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 19 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 59 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 71 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 68 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T00:29:39.834Z | false | 62 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 30 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T00:29:39.491Z | false | 30 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 18 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T00:29:40.177Z | false | 21 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 29 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T00:29:39.491Z | false | 30 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:09:39.423Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:09:39.423Z | false | 14 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:09:39.423Z | false | 17 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T00:29:39.491Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 13 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 18 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 13 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=subscription-lapsed&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 11 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=subscription-lapsed&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 20 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
