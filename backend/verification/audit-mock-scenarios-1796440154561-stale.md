# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-stale)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 69 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 15 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 14 | pass | pass · Selected stale state; native response. |
| GET /health/ready | 200 | — | — | — | 44 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 394 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 210 | pass | pass · Selected stale state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:12:06.215Z | true | 339 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 13 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:12:06.401Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 397 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:11:57.259Z | false | 23 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:11:57.259Z | false | 51 | pass | pass · Selected stale state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:11:57.259Z | false | 40 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 57 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:11:54.976Z | false | 82 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:11:54.976Z | true | 31 | pass | pass · Selected stale state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:11:54.976Z | true | 171 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:09:47.723Z | false | 63 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:09:47.723Z | true | 30 | pass | pass · Selected stale state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:09:47.723Z | true | 49 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 10 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 7 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:12:07.644Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:12:07.659Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:12:07.680Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:11:41.882Z | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:11:41.882Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:11:41.882Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:11:41.882Z | false | 102 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:11:41.882Z | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:11:41.882Z | true | 55 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | true | 43 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | true | 38 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 211 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | true | 74 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | true | 46 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 93 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | true | 89 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | true | 111 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 69 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 73 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:12:08.891Z | false | 64 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 19 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:11:40.146Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:12:08.989Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:11:38.132Z | false | 21 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:11:38.132Z | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:11:38.132Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:11:41.882Z | false | 64 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:11:41.882Z | true | 63 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:11:41.882Z | true | 65 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 15 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | true | 22 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:12:09.394Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:12:09.501Z | false | 249 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:12:09.701Z | true | 156 | pass | pass · Selected stale state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:12:09.888Z | true | 168 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:12:10.049Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 53 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | true | 43 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:11:39.590Z | true | 36 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 49 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | true | 68 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:12:10.364Z | true | 57 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 18 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:12:10.500Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:11:52.638Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:11:39.550Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 227 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | true | 184 | pass | pass · Selected stale state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | true | 164 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:12:11.184Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 589 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 660 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:12:12.519Z | false | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:12:12.540Z | false | 22 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:12:12.560Z | false | 20 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:12:12.583Z | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:12:12.605Z | true | 23 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:12:12.635Z | false | 27 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:12:12.663Z | true | 25 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:12:12.702Z | true | 38 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 32 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:12:12.788Z | false | 39 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 52 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:11:41.882Z | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:11:41.882Z | — | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:11:41.882Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:12:14.955Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:12:14.955Z | — | 8 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:12:14.955Z | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:12:14.955Z | false | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:12:15.314Z | false | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:12:15.314Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:12:15.314Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9u6y1d0001igvk6wok0a1n | 200 | — | 2026-12-05T03:12:15.314Z | — | 30 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9u6xrf0541igbsp0cidize | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:12:18.036Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9u703y0543igbsmqnr2m4x | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9u703y0543igbsmqnr2m4x | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:12:19.853Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 226 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 222 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 299 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:12:21.290Z | — | 11 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:12:21.290Z | — | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:12:21.290Z | false | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:11:38.132Z | false | 25 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:11:38.132Z | true | 25 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:11:38.132Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:12:22.500Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:12:22.500Z | — | 7 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:12:22.500Z | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:12:22.500Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9u73l00547igbs7cezxpcn | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-05T03:10:59.038Z | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-05T03:10:59.038Z | — | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-05T03:10:59.038Z | false | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-05T03:10:59.038Z | false | 18 | pass | pass |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-05T03:10:59.038Z | false | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-05T03:10:59.038Z | false | 18 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:12:23.238Z | false | 15 | pass | pass · Selected stale state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 50 | pass | pass |
| GET /metrics | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:11:53.735Z | true | 97 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:11:53.735Z | true | 103 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:11:53.735Z | true | 93 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 39 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:12:23.656Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 11 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 26 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 11 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 11 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 11 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 10 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:11:52.505Z | false | 8 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:11:52.505Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:11:52.505Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:11:51.857Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:11:51.857Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:11:51.857Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:11:51.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:11:51.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:11:51.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:11:51.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:11:51.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:11:51.000Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 15 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:11:51.857Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:11:51.857Z | false | 34 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:11:51.857Z | true | 28 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:11:51.857Z | true | 64 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:11:53.766Z | false | 50 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:11:53.766Z | true | 59 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:11:53.766Z | true | 101 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:11:41.882Z | false | 19 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:11:41.882Z | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:11:41.882Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 16 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:11:52.638Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:11:52.638Z | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:11:52.638Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:11:52.638Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:00:00.000Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:00:00.000Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:11:52.638Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:11:52.638Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:11:52.638Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:11:51.857Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:11:51.857Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:11:51.857Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:11:51.857Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:11:51.857Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:11:51.857Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:11:52.101Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:11:52.116Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:11:54.016Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796440200/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:12:25.294Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:12:25.294Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:12:25.294Z | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:12:25.294Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:12:25.294Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9u75qm054xigbsf0l66ppx | 200 | — | 2026-12-05T03:12:25.294Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:12:26.560Z | false | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:12:26.560Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:12:26.560Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/notifications/cmx9u76pr0003igvk4bjs00v8/read | 200 | — | 2026-12-05T03:12:26.560Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:12:26.560Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 75 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 24 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:12:28.324Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9u782r054zigbsf8r5noln | 204 | — | — | — | 51 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 33 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 33 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:12:29.561Z | — | 46 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:12:30.837Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:12:30.874Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:12:30.924Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:12:30.960Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:12:31.005Z | true | 23 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:12:31.053Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:12:31.124Z | true | 26 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:12:31.414Z | false | 67 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:12:32.007Z | false | 52 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/da133de2-577e-4336-ae43-f927a16bcb46 | 200 | 0 | 2026-12-05T03:12:31.991Z | false | 10 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/da133de2-577e-4336-ae43-f927a16bcb46 | 200 | 0 | 2026-12-05T03:12:31.991Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/shelly/da133de2-577e-4336-ae43-f927a16bcb46 | 200 | 0 | 2026-12-05T03:12:31.991Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/actions/7705afed-f665-48dd-8347-3f016d61d1a1 | 200 | — | 2026-12-05T03:12:31.414Z | false | 9 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/7705afed-f665-48dd-8347-3f016d61d1a1 | 200 | — | 2026-12-05T03:12:31.414Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/actions/7705afed-f665-48dd-8347-3f016d61d1a1 | 200 | — | 2026-12-05T03:12:31.414Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/da133de2-577e-4336-ae43-f927a16bcb46/switch | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 10 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 11 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9u79140550igbspzlf2ejq/home | 200 | — | 2026-12-05T03:12:31.991Z | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9u79140550igbspzlf2ejq/home | 200 | — | 2026-12-05T03:12:31.991Z | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u79140550igbspzlf2ejq/home | 200 | 2 | 2026-12-05T03:12:31.991Z | true | 26 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u79140550igbspzlf2ejq/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9u79140550igbspzlf2ejq/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:12:37.425Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9u79140550igbspzlf2ejq/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9u79140550igbspzlf2ejq/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/da133de2-577e-4336-ae43-f927a16bcb46 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:12:40.477Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:12:40.477Z | false | 9 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:12:40.477Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:12:40.477Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd | 200 | 0 | 2026-12-05T03:12:40.477Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd | 200 | 0 | 2026-12-05T03:12:40.477Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd | 200 | 1 | 2026-12-05T03:12:40.477Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/households/cmx9u7hgc0552igbstx82phpd | 200 | — | 2026-12-05T03:12:40.477Z | false | 27 | pass | pass |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd/space | 200 | — | 2026-12-05T03:12:40.477Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd/space | 200 | — | 2026-12-05T03:12:40.477Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd/space | 200 | 0 | 2026-12-05T03:12:40.477Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd/invites | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd/invites | 200 | 0 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9u7hgc0552igbstx82phpd/invites | 200 | 0 | 2026-12-05T03:12:41.174Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/invites | 202 | — | 2026-12-05T03:12:41.696Z | false | 20 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/lists | 201 | — | 2026-12-05T03:12:44.712Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9u7hgc0552igbstx82phpd/lists/cmx9u7kpz0554igbsdekxv1yv | 200 | — | 2026-12-05T03:12:44.712Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/lists/cmx9u7kpz0554igbsdekxv1yv/items | 201 | — | 2026-12-05T03:12:45.914Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9u7hgc0552igbstx82phpd/lists/cmx9u7kpz0554igbsdekxv1yv/items/cmx9u7lnd0556igbs8pycipp9 | 200 | — | 2026-12-05T03:12:45.914Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/notes | 201 | — | 2026-12-05T03:12:47.144Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9u7hgc0552igbstx82phpd/notes/cmx9u7mlk0558igbs2rvcqxgx | 200 | — | 2026-12-05T03:12:47.144Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/reminders | 201 | — | 2026-12-05T03:12:48.357Z | false | 38 | pass | pass |
| PATCH /api/v1/households/cmx9u7hgc0552igbstx82phpd/reminders/cmx9u7nj8055aigbsrh5fugx1 | 200 | — | 2026-12-05T03:12:48.357Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9u7hgc0552igbstx82phpd/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:12:50.155Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx9u7hgc0552igbstx82phpd/devices/cmx9u7ox7055bigbs8e6zaspp | 200 | — | 2026-12-05T03:12:40.477Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/household | 200 | — | 2026-12-05T03:12:48.357Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/household | 200 | — | 2026-12-05T03:12:48.357Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/household | 200 | 1 | 2026-12-05T03:12:48.357Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/agenda | 200 | 0 | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/agenda | 200 | 0 | 2026-12-05T03:12:52.109Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u7ox7055bigbs8e6zaspp/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/devices/cmx9u7ox7055bigbs8e6zaspp | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:12:53.236Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:12:53.255Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:12:53.818Z | false | 39 | pass | pass |
| DELETE /api/v1/me/parcels/53e342ea-6ebb-41a1-a494-63be74228832 | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:12:54.446Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:12:54.485Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:12:55.019Z | false | 63 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 32 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/calendars/connections/ba61cce8-33de-480d-83a1-29f3d775ed23 | 200 | — | 2026-12-05T03:12:55.019Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/ba61cce8-33de-480d-83a1-29f3d775ed23/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/ba61cce8-33de-480d-83a1-29f3d775ed23 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/lists/cmx9u7kpz0554igbsdekxv1yv/items/cmx9u7lnd0556igbs8pycipp9 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/lists/cmx9u7kpz0554igbsdekxv1yv | 204 | — | — | — | 36 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/notes/cmx9u7mlk0558igbs2rvcqxgx | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd/reminders/cmx9u7nj8055aigbsrh5fugx1 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9u7hgc0552igbstx82phpd | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 119 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 121 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 189 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:13:02.802Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 106 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 108 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 110 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 108 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 93 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 111 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 150 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | true | 141 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | true | 126 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 211 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | true | 189 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | true | 188 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:13:04.508Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:13:04.540Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:13:04.622Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:12:55.011Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:13:04.665Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 12 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 26 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:13:05.865Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:13:05.913Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:13:06.412Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:13:07.032Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 53 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 24 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:13:07.594Z | false | 22 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:13:07.594Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:13:07.594Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/b42766ca-84a8-46b0-90e3-02bf91db5828 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:13:09.402Z | false | 21 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:13:09.402Z | false | 7 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:13:09.402Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:13:09.402Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9u83ru0567igbsuyhyv3df/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u6v9w053rigbs630o37v5 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u6v9w053rigbs630o37v5 | 200 | — | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u6v9w053rigbs630o37v5 | 200 | — | 2026-12-05T03:12:55.011Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-b26c17fc318d27d36c61 | 200 | 1 | 2026-12-05T03:13:04.593Z | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b26c17fc318d27d36c61 | 200 | 1 | 2026-12-05T03:13:04.593Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-b26c17fc318d27d36c61 | 200 | 1 | 2026-12-05T03:13:04.593Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/admin/users/cmx9u80290004igvknkwnqfza | 200 | — | 2026-12-05T03:13:04.593Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx9u80290004igvknkwnqfza | 200 | — | 2026-12-05T03:13:04.593Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:13:11.287Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 48 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | true | 23 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:10:59.038Z | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:10:59.038Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:10:59.038Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:13:12.438Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-05T03:13:12.451Z | false | 30 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-05T03:13:12.451Z | true | 25 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-05T03:13:12.451Z | true | 31 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9u6v9w053rigbs630o37v5 | 200 | 50 | 2026-12-05T03:13:12.543Z | false | 17 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9u6v9w053rigbs630o37v5 | 200 | 50 | 2026-12-05T03:13:12.559Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9u6v9w053rigbs630o37v5 | 200 | 50 | 2026-12-05T03:13:12.578Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:13:12.634Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:13:13.041Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-05T03:10:52.337Z | false | 14 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-05T03:10:52.337Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-05T03:10:52.337Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:13:14.872Z | false | 23 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9u87zr058iigbs4rr0qhpx | 200 | — | 2026-12-05T03:13:14.872Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx9u87zr058iigbs4rr0qhpx/results | 200 | 0 | 2026-12-05T03:13:14.872Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx9u87zr058iigbs4rr0qhpx/results | 200 | 0 | 2026-12-05T03:13:14.872Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/experiments/cmx9u87zr058iigbs4rr0qhpx/results | 200 | 0 | 2026-12-05T03:13:14.872Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | true | 29 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:13:15.619Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/experiments/cmx9u87zr058iigbs4rr0qhpx/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/experiments | 200 | 0 | — | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/experiments | 200 | 0 | 2026-12-05T03:13:16.140Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/experiments/cmx9u87zr058iigbs4rr0qhpx/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:13:16.751Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/releases?version=0.0.0-audit.probe030a3ad7e2ef14c0 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/releases?version=0.0.0-audit.probe030a3ad7e2ef14c0 | 200 | 0 | — | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/releases?version=0.0.0-audit.probe030a3ad7e2ef14c0 | 200 | 0 | 2026-12-05T03:13:17.379Z | true | 31 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/releases/cmx9u89vk058tigbs66wgg6xg/seen | 404 | — | — | — | 9 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/translations | 200 | 0 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 16 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:11:53.766Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:11:53.766Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/story-summary | 404 | — | — | — | 23 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 15 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:13:20.974Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:10:59.038Z | false | 28 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:10:59.038Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:10:59.038Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-05T03:10:59.424Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-05T03:10:59.424Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-05T03:10:59.424Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:13:21.562Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/analytics-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/analytics-settings | 200 | — | — | true | 429 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/analytics-settings | 200 | — | 2026-12-05T03:13:05.164Z | true | 28 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/feedback | 201 | — | 2026-12-05T03:13:22.769Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/feature-flags | 200 | 49 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/feature-flags | 200 | 49 | 2026-12-05T03:13:15.563Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9u6v9w053rigbs630o37v5&paired=true&online=true | 200 | 1 | 2026-12-05T03:13:23.371Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9u6v9w053rigbs630o37v5&paired=true&online=true | 200 | 1 | 2026-12-05T03:13:23.371Z | false | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9u6v9w053rigbs630o37v5&paired=true&online=true | 200 | 1 | 2026-12-05T03:13:23.371Z | false | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k | 200 | — | 2026-12-05T03:13:23.371Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k | 200 | — | 2026-12-05T03:13:23.371Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k | 200 | — | 2026-12-05T03:13:23.371Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:13:23.981Z | false | 21 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9u8f0s059wigbs74y70mc2 | 200 | — | 2026-12-05T03:13:23.981Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9u86kx0589igbs7k2w3c7k | 200 | 1 | 2026-12-05T03:13:23.981Z | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9u86kx0589igbs7k2w3c7k | 200 | 1 | 2026-12-05T03:13:23.981Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9u86kx0589igbs7k2w3c7k | 200 | 1 | 2026-12-05T03:13:23.981Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9u8f0s059wigbs74y70mc2 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:13:25.801Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:13:25.801Z | false | 15 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:13:25.801Z | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:13:25.801Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/broadcasts | 200 | 1 | 2026-12-05T03:13:25.801Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/broadcasts | 200 | 1 | 2026-12-05T03:13:25.801Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/broadcasts | 200 | 1 | 2026-12-05T03:13:25.801Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9u8gfd05aaigbsueimjkrg | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9u802f0005igvkq646k65v | 200 | — | 2026-12-05T03:13:27.008Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:13:27.008Z | false | 20 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:13:27.008Z | true | 27 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:13:27.008Z | true | 33 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9u802f0005igvkq646k65v | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:13:22.769Z | false | 22 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:13:22.769Z | true | 28 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:13:22.769Z | true | 30 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9u802k0007igvkusk5mfhs | 200 | — | 2026-12-05T03:13:04.604Z | false | 20 | pass | pass |
| GET /api/v1/me/devices/cmx9u86kx0589igbs7k2w3c7k/log-consents | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/devices/cmx9u86kx0589igbs7k2w3c7k/log-consents | 200 | 0 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/devices/cmx9u86kx0589igbs7k2w3c7k/log-consents | 200 | 0 | 2026-12-05T03:13:28.259Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/devices/cmx9u86kx0589igbs7k2w3c7k/log-consents | 201 | — | 2026-12-05T03:13:28.837Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 202 | — | 2026-12-05T03:13:29.444Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 200 | 1 | 2026-12-05T03:13:29.444Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 200 | 1 | 2026-12-05T03:13:29.444Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 200 | 1 | 2026-12-05T03:13:29.444Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 200 | 1 | 2026-12-05T03:13:29.444Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 200 | 1 | 2026-12-05T03:13:29.444Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests | 200 | 1 | 2026-12-05T03:13:29.444Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests/cmx9u8j8k05b6igbs5m7dovgx/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests/cmx9u8j8k05b6igbs5m7dovgx | 200 | 1 | 2026-12-05T03:13:29.444Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests/cmx9u8j8k05b6igbs5m7dovgx | 200 | 1 | 2026-12-05T03:13:29.444Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9u86kx0589igbs7k2w3c7k/log-requests/cmx9u8j8k05b6igbs5m7dovgx | 200 | 1 | 2026-12-05T03:13:29.444Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/devices/cmx9u86kx0589igbs7k2w3c7k/log-consents/cmx9u8irp05b2igbst6bobja8 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 39 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 44 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 173 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 20 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:13:31.161Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | true | 32 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:13:31.253Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:13:31.287Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:13:31.310Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:11:51.857Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:13:31.373Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:13:31.406Z | false | 12 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 46 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 57 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 50 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:13:38.133Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 539 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | true | 823 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:13:40.793Z | true | 740 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 31 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 16 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:13:42.097Z | — | 22 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:13:43.936Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:13:43.948Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:13:43.958Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:13:43.971Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/images/6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25 | 200 | — | 2026-12-05T03:13:44.544Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25/url | 200 | — | 2026-12-05T03:13:44.544Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:13:44.544Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:13:44.544Z | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/img/info?assetId=6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:13:44.544Z | true | 22 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/images/6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25/url | 200 | — | 2026-12-05T03:13:44.544Z | false | 32 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/images | 200 | 1 | 2026-12-05T03:13:45.807Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/images | 200 | 1 | 2026-12-05T03:13:45.818Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/images | 200 | 1 | 2026-12-05T03:13:45.834Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/images/6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25/url | 200 | — | 2026-12-05T03:13:44.544Z | false | 30 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/6ae1ebdf-b3a7-4be2-8250-e446c4ffaf25 | 204 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:13:47.574Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/status | 200 | — | 2026-12-05T03:13:42.097Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/status | 200 | — | 2026-12-05T03:13:42.097Z | — | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/status | 200 | — | 2026-12-05T03:13:42.097Z | false | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:13:42.097Z | false | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:13:42.097Z | false | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:13:42.097Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/devices/cmx9u8t0005bnigbs2bo1mf1r | 200 | — | 2026-12-05T03:13:42.097Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/display-settings | 200 | 11 | — | — | 9 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/display-settings | 200 | 11 | — | — | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/display-settings | 200 | 11 | 2026-12-05T03:13:43.324Z | false | 13 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/display-settings | 200 | 11 | — | — | 43 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/feed | 200 | 87 | 2026-12-05T03:13:48.839Z | false | 1275 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/feed | 200 | 87 | 2026-12-05T03:13:50.107Z | true | 1146 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/feed | 200 | 87 | 2026-12-05T03:13:50.107Z | true | 595 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/events | 202 | — | — | — | 128 | pass | pass |
| POST /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:13:52.736Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:13:52.736Z | false | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:13:52.736Z | false | 17 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/actions | 201 | — | 2026-12-05T03:13:53.348Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/actions | 200 | 1 | 2026-12-05T03:13:53.348Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/actions | 200 | 1 | 2026-12-05T03:13:53.348Z | false | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/actions | 200 | 1 | 2026-12-05T03:13:53.348Z | false | 12 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/actions/cmx9u91ok05bxigbse9onrzo1/ack | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9u8t0005bnigbs2bo1mf1r/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:13:53.990Z | false | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 13 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 15 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 15 | pass | pass · Unchanged active state. |
| GET /api/v1/s/4g9T-_QaV14L | 302 | — | — | — | 26 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 81 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 81 | pass | pass · Selected stale state; native response. |
| DELETE /api/v1/me/devices/cmx9u8t0005bnigbs2bo1mf1r | 204 | — | — | — | 43 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 407 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 396 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 376 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 770 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:11:53.766Z | false | 37 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:11:53.766Z | true | 32 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:11:53.766Z | true | 45 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 40 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | true | 33 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:09:33.242Z | true | 39 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 38 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | true | 38 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:09:33.242Z | true | 36 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:11:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:11:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:11:00.000Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:11:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:11:00.000Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:11:00.000Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | true | 26 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | true | 30 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | true | 100 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 88 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | true | 106 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:11:42.381Z | true | 90 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 39 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | true | 34 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:11:41.957Z | true | 41 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 19 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:11:42.811Z | true | 22 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 35 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | true | 34 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:11:41.957Z | true | 43 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:51:41.882Z | false | 32 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:51:41.882Z | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:51:41.882Z | true | 22 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:11:41.957Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 14 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 17 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 13 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 11 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
