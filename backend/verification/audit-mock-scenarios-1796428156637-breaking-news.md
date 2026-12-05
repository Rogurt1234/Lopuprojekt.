# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-breaking-news)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 45 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 11 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /health/ready | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 483 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 148 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T00:21:39.986Z | false | 220 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T00:21:40.085Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 1 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 297 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:21:34.254Z | false | 15 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:21:34.254Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:21:34.254Z | false | 21 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:21:39.082Z | false | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:21:39.082Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:21:39.082Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T00:21:40.785Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T00:21:40.797Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-05T00:21:40.808Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:21:22.667Z | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:21:22.667Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:21:22.667Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:21:22.667Z | false | 10 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:21:22.667Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:21:22.667Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 21 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 33 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 21 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 20 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 19 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:21:41.103Z | false | 22 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T00:21:21.083Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:21:41.142Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:21:19.324Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:21:19.324Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:21:19.324Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:21:22.667Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:21:22.667Z | false | 17 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:21:22.667Z | false | 22 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:21:41.272Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:21:19.324Z | false | 31 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:21:19.324Z | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:21:19.324Z | false | 18 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:21:41.353Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T00:21:20.608Z | false | 25 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 25 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:21:41.512Z | false | 28 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:21:41.566Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T00:21:31.852Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T00:21:20.552Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 106 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 101 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:21:41.922Z | false | 3 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 315 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 285 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:21:42.842Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:21:42.876Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 26 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:21:22.667Z | — | 5 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:21:22.667Z | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:21:22.667Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:21:44.965Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:21:44.965Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:21:44.965Z | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:21:44.965Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:21:45.136Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:21:45.136Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:21:45.136Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9o3odr0001ig2wi9tq6bn4 | 200 | — | 2026-12-05T00:21:45.136Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9o3o900fqnigpwdcrcgc7e | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:21:48.057Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9o3qlh0fqpigpwx9v2mk0l | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9o3qlh0fqpigpwx9v2mk0l | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:21:49.834Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 168 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 30 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 88 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:21:51.044Z | — | 8 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:21:51.044Z | — | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:21:51.044Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:21:19.324Z | false | 15 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:21:19.324Z | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:21:19.324Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:21:52.261Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:21:52.261Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:21:52.261Z | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:21:52.261Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9o3tvp0fqtigpwkrx55798 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 10 | 2026-12-05T00:15:40.949Z | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 10 | 2026-12-05T00:15:40.949Z | — | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/jobs | 200 | 10 | 2026-12-05T00:15:40.949Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/status | 200 | 10 | 2026-12-05T00:15:40.949Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 10 | 2026-12-05T00:15:40.949Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/status | 200 | 10 | 2026-12-05T00:15:40.949Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:21:52.978Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:21:32.307Z | true | 61 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:21:32.307Z | true | 62 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:21:32.307Z | true | 59 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:21:53.229Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 8 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:21:31.739Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:21:31.739Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:21:31.739Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:21:31.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:21:31.000Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:21:31.000Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:21:31.000Z | false | 5 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:21:31.000Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:21:31.000Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T00:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:21:31.160Z | false | 31 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:21:31.160Z | false | 25 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T00:21:31.160Z | false | 53 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:21:32.329Z | false | 39 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:21:32.329Z | false | 50 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T00:21:32.329Z | false | 74 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:21:22.667Z | false | 14 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:21:22.667Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:21:22.667Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T00:21:31.852Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:21:31.852Z | false | 5 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:21:31.852Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T00:21:31.852Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:21:31.852Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:21:31.852Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:21:31.852Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:21:31.160Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:21:31.160Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:21:31.160Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:21:31.160Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:21:31.160Z | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:21:31.160Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T00:21:31.382Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T00:21:31.395Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:21:32.442Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 3 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796430000/0/0/0.png | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:21:54.435Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:21:54.435Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:21:54.435Z | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:21:54.435Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:21:54.435Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9o3vk30frjigpwl2cxvfbl | 200 | — | 2026-12-05T00:21:54.435Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:21:55.696Z | false | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:21:55.696Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:21:55.696Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/notifications/cmx9o3wj40003ig2wg7m4i9bg/read | 200 | — | 2026-12-05T00:21:55.696Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:21:55.696Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 345 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=breaking-news | 200 | 1 | 2026-12-05T00:21:56.302Z | false | 52 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:21:57.454Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9o3xvy0frligpwdi8w0yj5 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:21:58.665Z | — | 19 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:21:59.912Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:21:59.932Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:21:59.947Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:21:59.960Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:21:59.973Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:21:59.988Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:22:00.016Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:22:00.523Z | false | 38 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:22:01.123Z | false | 32 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/eff1102e-722a-43b2-90fc-94a711587a10 | 200 | 0 | 2026-12-05T00:22:01.115Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/eff1102e-722a-43b2-90fc-94a711587a10 | 200 | 0 | 2026-12-05T00:22:01.115Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/shelly/eff1102e-722a-43b2-90fc-94a711587a10 | 200 | 0 | 2026-12-05T00:22:01.115Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/integrations/actions/97f9f3f0-30ff-4585-88fc-25a0c63ce05b | 200 | — | 2026-12-05T00:22:00.523Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/97f9f3f0-30ff-4585-88fc-25a0c63ce05b | 200 | — | 2026-12-05T00:22:00.523Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/integrations/actions/97f9f3f0-30ff-4585-88fc-25a0c63ce05b | 200 | — | 2026-12-05T00:22:00.523Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/eff1102e-722a-43b2-90fc-94a711587a10/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/home | 200 | — | 2026-12-05T00:22:01.115Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/home | 200 | — | 2026-12-05T00:22:01.115Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/home | 200 | 2 | 2026-12-05T00:22:01.115Z | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/home/actions | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:22:06.567Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9o3ytk0frmigpwfb9ny65d/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/eff1102e-722a-43b2-90fc-94a711587a10 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:22:09.591Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:22:09.591Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:22:09.591Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:22:09.591Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca | 200 | 0 | 2026-12-05T00:22:09.591Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca | 200 | 0 | 2026-12-05T00:22:09.591Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca | 200 | 1 | 2026-12-05T00:22:09.591Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/households/cmx9o47930froigpw8yx18xca | 200 | — | 2026-12-05T00:22:09.591Z | false | 24 | pass | pass |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca/space | 200 | — | 2026-12-05T00:22:09.591Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca/space | 200 | — | 2026-12-05T00:22:09.591Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca/space | 200 | 0 | 2026-12-05T00:22:09.591Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca/invites | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca/invites | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/households/cmx9o47930froigpw8yx18xca/invites | 200 | 0 | 2026-12-05T00:22:10.251Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/invites | 202 | — | 2026-12-05T00:22:10.801Z | false | 16 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/members/missing | 404 | — | — | — | 14 | pass | pass |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/lists | 201 | — | 2026-12-05T00:22:13.820Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9o47930froigpw8yx18xca/lists/cmx9o4aik0frqigpwnrxdngg8 | 200 | — | 2026-12-05T00:22:13.820Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/lists/cmx9o4aik0frqigpwnrxdngg8/items | 201 | — | 2026-12-05T00:22:15.024Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9o47930froigpw8yx18xca/lists/cmx9o4aik0frqigpwnrxdngg8/items/cmx9o4bfz0frsigpw8lb23h1p | 200 | — | 2026-12-05T00:22:15.024Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/notes | 201 | — | 2026-12-05T00:22:16.234Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9o47930froigpw8yx18xca/notes/cmx9o4cdm0fruigpw9cu9rkoa | 200 | — | 2026-12-05T00:22:16.234Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/reminders | 201 | — | 2026-12-05T00:22:17.448Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9o47930froigpw8yx18xca/reminders/cmx9o4dbc0frwigpw9ijqvfxz | 200 | — | 2026-12-05T00:22:17.448Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9o47930froigpw8yx18xca/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:22:19.270Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9o47930froigpw8yx18xca/devices/cmx9o4epy0frxigpw1cc5cnp2 | 200 | — | 2026-12-05T00:22:09.591Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/household | 200 | — | 2026-12-05T00:22:17.448Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/household | 200 | — | 2026-12-05T00:22:17.448Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/household | 200 | 1 | 2026-12-05T00:22:17.448Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/agenda | 200 | 0 | — | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/agenda | 200 | 0 | 2026-12-05T00:22:21.198Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4epy0frxigpw1cc5cnp2/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/devices/cmx9o4epy0frxigpw1cc5cnp2 | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:22:22.343Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:22:22.358Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:22:22.921Z | false | 36 | pass | pass |
| DELETE /api/v1/me/parcels/0df8bdd9-488a-4fde-b567-115feb93b9ab | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:22:23.563Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:22:23.589Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:22:24.142Z | false | 56 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/calendars/connections/477929ce-fea5-499c-bf25-de5207ac8ebf | 200 | — | 2026-12-05T00:22:24.142Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/477929ce-fea5-499c-bf25-de5207ac8ebf/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/477929ce-fea5-499c-bf25-de5207ac8ebf | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/lists/cmx9o4aik0frqigpwnrxdngg8/items/cmx9o4bfz0frsigpw8lb23h1p | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/lists/cmx9o4aik0frqigpwnrxdngg8 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/notes/cmx9o4cdm0fruigpw9cu9rkoa | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca/reminders/cmx9o4dbc0frwigpw9ijqvfxz | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx9o47930froigpw8yx18xca | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 69 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 65 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 72 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:22:31.656Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 67 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 70 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 67 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 70 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 75 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 69 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 123 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 130 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 134 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:22:32.712Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:22:32.728Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:22:32.794Z | false | 4 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:22:24.136Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:22:32.821Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 16 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 23 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 17 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:22:34.050Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:22:34.071Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:22:34.612Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:22:35.210Z | false | 3 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 39 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:22:35.790Z | false | 15 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:22:35.790Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:22:35.790Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/865125c6-42a2-49f0-8624-4cd5b957dd60 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:22:37.616Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:22:37.616Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:22:37.616Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:22:37.616Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9o4svj0fstigpwwcegp9vs/label | 200 | — | — | false | 17 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o3m4e0fqligpw5zlcmplx | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o3m4e0fqligpw5zlcmplx | 200 | — | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9o3m4e0fqligpw5zlcmplx | 200 | — | 2026-12-05T00:22:24.136Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-438a59e9ad70737b1646 | 200 | 1 | 2026-12-05T00:22:32.773Z | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-438a59e9ad70737b1646 | 200 | 1 | 2026-12-05T00:22:32.773Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-438a59e9ad70737b1646 | 200 | 1 | 2026-12-05T00:22:32.773Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/admin/users/cmx9o4p500004ig2w0fe9abvg | 200 | — | 2026-12-05T00:22:32.773Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx9o4p500004ig2w0fe9abvg | 200 | — | 2026-12-05T00:22:32.773Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:22:39.477Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 34 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 11 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 18 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 10 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:15:40.949Z | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:15:40.949Z | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:15:40.949Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:22:40.648Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-05T00:22:40.659Z | false | 21 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-05T00:22:40.659Z | false | 18 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/job-requests | 200 | 12 | 2026-12-05T00:22:40.659Z | false | 23 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9o3m4e0fqligpw5zlcmplx | 200 | 50 | 2026-12-05T00:22:40.724Z | false | 13 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9o3m4e0fqligpw5zlcmplx | 200 | 50 | 2026-12-05T00:22:40.735Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9o3m4e0fqligpw5zlcmplx | 200 | 50 | 2026-12-05T00:22:40.747Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:22:40.782Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:22:41.245Z | — | 17 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 6 | 2026-12-05T00:14:11.608Z | false | 11 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 6 | 2026-12-05T00:14:11.608Z | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/experiments | 200 | 6 | 2026-12-05T00:14:11.608Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:22:43.075Z | false | 21 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9o4x370fv4igpw0btn8kg9 | 200 | — | 2026-12-05T00:22:43.075Z | false | 27 | pass | pass |
| GET /api/v1/admin/experiments/cmx9o4x370fv4igpw0btn8kg9/results | 200 | 0 | 2026-12-05T00:22:43.075Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmx9o4x370fv4igpw0btn8kg9/results | 200 | 0 | 2026-12-05T00:22:43.075Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/experiments/cmx9o4x370fv4igpw0btn8kg9/results | 200 | 0 | 2026-12-05T00:22:43.075Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:22:43.769Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/experiments/cmx9o4x370fv4igpw0btn8kg9/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/experiments | 200 | 0 | — | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/experiments | 200 | 0 | 2026-12-05T00:22:44.331Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/experiments/cmx9o4x370fv4igpw0btn8kg9/events | 202 | — | — | false | 13 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:22:44.918Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/releases?version=0.0.0-audit.probe84b53d1403065283 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/releases?version=0.0.0-audit.probe84b53d1403065283 | 200 | 0 | — | false | 12 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/releases?version=0.0.0-audit.probe84b53d1403065283 | 200 | 0 | 2026-12-05T00:22:45.546Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/releases/cmx9o4yyh0fvfigpwges80znk/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/translations | 200 | 0 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 15 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 18 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T00:21:32.329Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T00:21:32.329Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/narration | 200 | — | — | false | 25 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 3 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/coverage | 404 | — | — | — | 26 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 13 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:22:49.151Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:15:40.949Z | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:15:40.949Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:15:40.949Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 11 | 2026-12-05T00:15:41.285Z | false | 18 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 11 | 2026-12-05T00:15:41.285Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 11 | 2026-12-05T00:15:41.285Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:22:49.750Z | false | 23 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/analytics-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/analytics-settings | 200 | — | — | false | 319 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/analytics-settings | 200 | — | 2026-12-05T00:22:33.368Z | false | 25 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/feedback | 201 | — | 2026-12-05T00:22:50.957Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/feature-flags | 200 | 49 | 2026-12-05T00:22:43.742Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9o3m4e0fqligpw5zlcmplx&paired=true&online=true | 200 | 1 | 2026-12-05T00:22:51.555Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9o3m4e0fqligpw5zlcmplx&paired=true&online=true | 200 | 1 | 2026-12-05T00:22:51.555Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9o3m4e0fqligpw5zlcmplx&paired=true&online=true | 200 | 1 | 2026-12-05T00:22:51.555Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4 | 200 | — | 2026-12-05T00:22:51.555Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4 | 200 | — | 2026-12-05T00:22:51.555Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4 | 200 | — | 2026-12-05T00:22:51.555Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:22:52.181Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9o54450fwiigpwqzuz732l | 200 | — | 2026-12-05T00:22:52.181Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9o4voc0fuvigpwriqelva4 | 200 | 1 | 2026-12-05T00:22:52.181Z | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9o4voc0fuvigpwriqelva4 | 200 | 1 | 2026-12-05T00:22:52.181Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9o4voc0fuvigpwriqelva4 | 200 | 1 | 2026-12-05T00:22:52.181Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9o54450fwiigpwqzuz732l | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:22:53.995Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:22:53.995Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:22:53.995Z | false | 18 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:22:53.995Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/broadcasts | 200 | 1 | 2026-12-05T00:22:53.995Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/broadcasts | 200 | 1 | 2026-12-05T00:22:53.995Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/broadcasts | 200 | 1 | 2026-12-05T00:22:53.995Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9o55ii0fwwigpwycxx6o0r | 204 | — | — | — | 21 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9o4p550005ig2who1fp5xk | 200 | — | 2026-12-05T00:22:55.199Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:22:55.199Z | false | 18 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:22:55.199Z | false | 21 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:22:55.199Z | false | 21 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9o4p550005ig2who1fp5xk | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:22:50.957Z | false | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:22:50.957Z | false | 21 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:22:50.957Z | false | 24 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9o4p5a0007ig2wh1suoltw | 200 | — | 2026-12-05T00:22:32.782Z | false | 22 | pass | pass |
| GET /api/v1/me/devices/cmx9o4voc0fuvigpwriqelva4/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9o4voc0fuvigpwriqelva4/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/devices/cmx9o4voc0fuvigpwriqelva4/log-consents | 200 | 0 | 2026-12-05T00:22:56.443Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/me/devices/cmx9o4voc0fuvigpwriqelva4/log-consents | 201 | — | 2026-12-05T00:22:57.015Z | false | 12 | pass | pass |
| POST /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 202 | — | 2026-12-05T00:22:57.631Z | false | 20 | pass | pass |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/log-requests | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o4voc0fuvigpwriqelva4/log-requests/cmx9o58bi0fxsigpwz90g33k3/result | 200 | — | — | false | 14 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests/cmx9o58bi0fxsigpwz90g33k3 | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests/cmx9o58bi0fxsigpwz90g33k3 | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices/cmx9o4voc0fuvigpwriqelva4/log-requests/cmx9o58bi0fxsigpwz90g33k3 | 200 | 1 | 2026-12-05T00:22:57.631Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| DELETE /api/v1/me/devices/cmx9o4voc0fuvigpwriqelva4/log-consents/cmx9o57ue0fxoigpwch6ixl3y | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 29 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 28 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 165 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 28 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 20 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:22:59.259Z | false | 22 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 21 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:22:59.333Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:22:59.362Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:22:59.388Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T00:21:31.160Z | false | 18 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:22:59.449Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:22:59.483Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 62 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 44 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 33 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:23:06.212Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 364 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 361 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:23:07.859Z | false | 363 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 12 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:23:09.150Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/status | 200 | — | 2026-12-05T00:23:09.150Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/status | 200 | — | 2026-12-05T00:23:09.150Z | — | 9 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/status | 200 | — | 2026-12-05T00:23:09.150Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:23:09.150Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:23:09.150Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:23:09.150Z | false | 6 | pass | pass · Selected breaking-news state; canonical response. |
| PATCH /api/v1/me/devices/cmx9o5h7h0fy9igpwvutd520h | 200 | — | 2026-12-05T00:23:09.150Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/display-settings | 200 | 11 | 2026-12-05T00:23:10.362Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| PUT /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/feed | 200 | 87 | 2026-12-05T00:23:11.611Z | false | 578 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/feed | 200 | 87 | 2026-12-05T00:23:12.190Z | false | 555 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/feed | 200 | 87 | 2026-12-05T00:23:12.190Z | false | 386 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/events | 202 | — | — | — | 95 | pass | pass |
| POST /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:23:13.845Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:23:13.845Z | false | 14 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:23:13.845Z | false | 16 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/actions | 201 | — | 2026-12-05T00:23:14.450Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/actions | 200 | 1 | 2026-12-05T00:23:14.450Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/actions | 200 | 1 | 2026-12-05T00:23:14.450Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/actions | 200 | 1 | 2026-12-05T00:23:14.450Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/actions/cmx9o5laq0fyhigpwf195jhb1/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/devices/cmx9o5h7h0fy9igpwvutd520h/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:23:15.080Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 10 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 12 | pass | pass · Selected breaking-news state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 13 | pass | pass · Unchanged active state. |
| GET /api/v1/s/2kFlU9xtZsEr | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 46 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 41 | pass | pass · Selected breaking-news state; native response. |
| DELETE /api/v1/me/devices/cmx9o5h7h0fy9igpwvutd520h | 204 | — | — | — | 30 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 283 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 303 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 310 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 410 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:21:32.329Z | false | 21 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:21:32.329Z | false | 22 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:21:32.329Z | false | 29 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 19 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 23 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-04T23:49:35.745Z | false | 20 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:21:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:21:00.000Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:21:00.000Z | false | 9 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:21:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:21:00.000Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:21:00.000Z | false | 13 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 39 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 56 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 60 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T00:21:23.087Z | false | 73 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T00:21:22.733Z | false | 25 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T00:21:23.425Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 25 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 27 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T00:21:22.733Z | false | 28 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:01:22.667Z | false | 21 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:01:22.667Z | false | 13 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:01:22.667Z | false | 15 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T00:21:22.733Z | false | 7 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 8 | pass | pass · Selected breaking-news state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 14 | pass | pass · Selected breaking-news state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 10 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=breaking-news | 200 | 1 | 2026-12-05T00:23:22.476Z | false | 46 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=breaking-news | 200 | 1 | 2026-12-05T00:23:22.476Z | false | 16 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
