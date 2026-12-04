# Isolated mock backend endpoint audit (mock-scenarios-1796425591718-empty)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 64 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 13 | pass | pass |
| GET /api/v1/health | 200 | 12 | — | — | 9 | pass | pass · Selected empty state; native response. |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 511 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 168 | pass | pass · Selected empty state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:06:59.838Z | false | 336 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:07:00.009Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 28 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 355 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:06:52.699Z | false | 15 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-04T23:06:52.699Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-04T23:06:52.699Z | false | 31 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:06:48.431Z | false | 22 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-04T23:06:48.431Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-04T23:06:48.431Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 7 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:07:00.788Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:07:00.805Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:07:00.823Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:06:39.378Z | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?limit=20 | 200 | 0 | 2026-12-04T23:06:35.075Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:06:39.378Z | false | 12 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | 2026-12-04T23:06:35.075Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 11 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 32 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 0 | — | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=today | 200 | 0 | 2026-12-04T23:06:37.219Z | false | 33 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | — | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | 2026-12-04T23:06:37.254Z | false | 32 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-04T23:07:01.176Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | 2026-12-04T23:06:37.762Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-04T23:07:01.230Z | false | 7 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:06:35.038Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:06:35.038Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:06:35.038Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:06:39.378Z | false | 25 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:06:39.378Z | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:06:39.378Z | false | 39 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 10 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-04T23:07:01.413Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:06:35.038Z | false | 35 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 0 | 2026-12-04T23:07:01.478Z | false | 24 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-04T23:07:01.506Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:06:37.219Z | false | 33 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-04T23:07:01.691Z | false | 33 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T23:07:01.767Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | 2026-12-04T23:06:49.468Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | 2026-12-04T23:06:37.183Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 102 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 100 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 97 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected empty state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-04T23:07:02.121Z | false | 3 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 334 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 285 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-04T23:07:03.039Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 14 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-04T23:07:03.073Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 27 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:06:39.378Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 0 | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/saved | 200 | 0 | 2026-12-04T23:07:03.976Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:07:05.154Z | — | 11 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:07:05.154Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:07:05.154Z | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:07:05.154Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:07:05.321Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-04T23:07:05.450Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9lfnqh0001ig7w6jc4lfdb | 200 | — | 2026-12-04T23:07:05.321Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9lfnlt02frigj0qzwdw27w | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/portfolio | 200 | 0 | 2026-12-04T23:07:08.228Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9lfpxu02ftigj00d68yq6f | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9lfpxu02ftigj00d68yq6f | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 0 | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/stops | 200 | 0 | 2026-12-04T23:07:10.008Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 206 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 30 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 117 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:07:11.214Z | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 0 | — | — | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/history | 200 | 0 | 2026-12-04T23:07:11.254Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:06:35.038Z | false | 15 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/recommendations | 200 | 0 | 2026-12-04T23:07:11.305Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:07:12.417Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:07:12.417Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:07:12.417Z | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:07:12.417Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9lft7l02fxigj0p2rubank | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/jobs | 200 | 0 | 2026-12-04T23:07:13.066Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/status | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/status | 200 | 0 | 2026-12-04T23:07:13.117Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 0 | 2026-12-04T23:07:13.153Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:06:50.696Z | true | 64 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 0 | — | true | 64 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feeds | 200 | 0 | 2026-12-04T23:07:13.388Z | true | 66 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/layers | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers | 200 | 0 | 2026-12-04T23:07:13.411Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 10 | pass | pass |
| GET /api/v1/layers/natural | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/natural | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/disasters | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/wildfires | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 11 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/news-events | 200 | 0 | 2026-12-04T23:06:50.842Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/conflict | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:06:49.287Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/ships | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/cables | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/energy | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/energy | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:06:48.688Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:06:48.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 0 | 2026-12-04T23:06:48.962Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:06:48.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:06:48.000Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:06:48.000Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/incidents | 200 | 0 | 2026-12-04T23:07:13.887Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/ships | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 42 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T23:06:48.688Z | false | 90 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:06:50.696Z | false | 44 | pass | pass |
| GET /api/v1/countries/EE | 200 | 0 | 2026-12-04T23:06:48.688Z | false | 44 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-04T23:06:48.688Z | false | 99 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:06:39.378Z | false | 16 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-04T23:06:39.378Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-04T23:06:39.378Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:06:49.468Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:06:49.468Z | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:06:49.468Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:06:49.468Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T23:06:49.560Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:06:49.468Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:06:49.468Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:06:49.468Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:06:48.688Z | false | 13 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/commodities | 200 | 0 | 2026-12-04T23:06:48.926Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:06:48.688Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:06:48.688Z | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:06:48.688Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:06:48.901Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:06:48.913Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:06:39.378Z | false | 14 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:06:50.842Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:00:00.000Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796425200/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:07:14.830Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:07:14.830Z | false | 6 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alert-rules | 200 | 0 | 2026-12-04T23:07:14.857Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:07:14.830Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9lfv2m02gnigj00xo3uqw7 | 200 | — | 2026-12-04T23:07:14.830Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:07:16.089Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-04T23:07:16.127Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/notifications/cmx9lfw1l0003ig7wpk1etg8c/read | 200 | — | 2026-12-04T23:07:16.089Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:07:16.089Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 8 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 19 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:07:17.854Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9lfxem02gpigj07hdqix0r | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:07:19.071Z | — | 29 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-04T23:07:20.335Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:07:20.350Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-04T23:07:20.370Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-04T23:07:20.393Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-04T23:07:20.415Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-04T23:07:20.431Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-04T23:07:20.456Z | false | 8 | FAIL | FAIL · Selected empty state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:07:20.930Z | false | 43 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:07:21.541Z | false | 46 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/3676c930-9942-4340-ba43-71684acb7308 | 200 | 0 | 2026-12-04T23:07:21.532Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/3676c930-9942-4340-ba43-71684acb7308 | 200 | 0 | 2026-12-04T23:07:21.532Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly/3676c930-9942-4340-ba43-71684acb7308 | 200 | 0 | 2026-12-04T23:07:21.532Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/actions/bc0836aa-ac90-4d9f-bf37-8fe5bdf3ab3a | 200 | — | 2026-12-04T23:07:20.930Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/bc0836aa-ac90-4d9f-bf37-8fe5bdf3ab3a | 200 | — | 2026-12-04T23:07:20.930Z | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/actions/bc0836aa-ac90-4d9f-bf37-8fe5bdf3ab3a | 200 | — | 2026-12-04T23:07:20.930Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/3676c930-9942-4340-ba43-71684acb7308/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/home | 200 | — | 2026-12-04T23:07:21.532Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/home | 200 | — | 2026-12-04T23:07:21.532Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/home | 200 | 2 | 2026-12-04T23:07:21.532Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/automations/audit-missing/override | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:07:26.989Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/home-commands/claim | 200 | — | — | false | 24 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9lfycf02gqigj0hhi0o2uz/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/3676c930-9942-4340-ba43-71684acb7308 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:07:30.016Z | false | 22 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:07:30.016Z | false | 9 | pass | pass |
| GET /api/v1/me/households | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/households | 200 | 0 | 2026-12-04T23:07:30.047Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb | 200 | 0 | 2026-12-04T23:07:30.016Z | false | 14 | pass | pass |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb | 200 | 0 | 2026-12-04T23:07:30.016Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb | 200 | 1 | 2026-12-04T23:07:30.016Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/households/cmx9lg6sf02gsigj04c7omsgb | 200 | — | 2026-12-04T23:07:30.016Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/space | 200 | — | 2026-12-04T23:07:30.016Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/space | 200 | — | 2026-12-04T23:07:30.016Z | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/space | 200 | 0 | 2026-12-04T23:07:30.016Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/invites | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/invites | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/invites | 200 | 0 | 2026-12-04T23:07:30.694Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/invites | 202 | — | 2026-12-04T23:07:31.223Z | false | 20 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/lists | 201 | — | 2026-12-04T23:07:34.263Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/lists/cmx9lga2e02guigj0vsz1ll3j | 200 | — | 2026-12-04T23:07:34.263Z | false | 37 | pass | pass |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/lists/cmx9lga2e02guigj0vsz1ll3j/items | 201 | — | 2026-12-04T23:07:35.472Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/lists/cmx9lga2e02guigj0vsz1ll3j/items/cmx9lgb0002gwigj04kle5joe | 200 | — | 2026-12-04T23:07:35.472Z | false | 39 | pass | pass |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/notes | 201 | — | 2026-12-04T23:07:36.676Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/notes/cmx9lgbxg02gyigj0rdnk4ar2 | 200 | — | 2026-12-04T23:07:36.676Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/reminders | 201 | — | 2026-12-04T23:07:37.904Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/reminders/cmx9lgcvj02h0igj02kdrfl1f | 200 | — | 2026-12-04T23:07:37.904Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:07:39.721Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/devices/cmx9lgea002h1igj03w2kxvr6 | 200 | — | 2026-12-04T23:07:30.016Z | false | 41 | pass | pass |
| GET /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/household | 200 | — | 2026-12-04T23:07:37.904Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/household | 200 | — | 2026-12-04T23:07:37.904Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/household | 200 | 1 | 2026-12-04T23:07:37.904Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/agenda | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/agenda | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/agenda | 200 | 0 | 2026-12-04T23:07:41.671Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgea002h1igj03w2kxvr6/household/actions | 200 | — | — | false | 45 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/devices/cmx9lgea002h1igj03w2kxvr6 | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-04T23:07:42.793Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-04T23:07:42.811Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:07:43.363Z | false | 38 | pass | pass |
| DELETE /api/v1/me/parcels/4f8ccf44-46bc-4a8a-ba40-133654197936 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-04T23:07:43.999Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-04T23:07:44.032Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:07:44.568Z | false | 77 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 32 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-04T23:07:44.645Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/calendars/connections/b9e06625-01ed-4ce9-b634-58e30f724c34 | 200 | — | 2026-12-04T23:07:44.568Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/b9e06625-01ed-4ce9-b634-58e30f724c34/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 15 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/b9e06625-01ed-4ce9-b634-58e30f724c34 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/lists/cmx9lga2e02guigj0vsz1ll3j/items/cmx9lgb0002gwigj04kle5joe | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/lists/cmx9lga2e02guigj0vsz1ll3j | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/notes/cmx9lgbxg02gyigj0rdnk4ar2 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb/reminders/cmx9lgcvj02h0igj02kdrfl1f | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9lg6sf02gsigj04c7omsgb | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 76 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | — | false | 80 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-04T23:06:49.424Z | false | 84 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-04T23:07:52.125Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 79 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 69 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | 2026-12-04T23:06:49.424Z | false | 74 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 68 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | 2026-12-04T23:06:49.424Z | false | 71 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 99 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 83 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | 2026-12-04T23:06:49.424Z | false | 77 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 132 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 125 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-04T23:06:49.424Z | false | 122 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-04T23:07:53.243Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-04T23:07:53.260Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-04T23:07:53.334Z | false | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-04T23:07:44.556Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-04T23:07:53.364Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 28 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/analytics | 200 | 0 | 2026-12-04T23:07:54.516Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-04T23:07:54.587Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-04T23:07:54.610Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-04T23:07:55.140Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected empty state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-04T23:07:55.749Z | false | 4 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 30 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | 2026-12-04T23:07:56.925Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:07:56.315Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 0 | 2026-12-04T23:07:56.969Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/ed7ca73a-4506-489a-b778-81f454fa7310 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:07:58.142Z | false | 21 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:07:58.142Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feedback | 200 | 0 | 2026-12-04T23:07:58.166Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9lgshq02hxigj0z0wv8xxf/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:06:50.616Z | false | 16 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:06:50.616Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:06:50.616Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lflhy02fpigj0qeljepse | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lflhy02fpigj0qeljepse | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lflhy02fpigj0qeljepse | 200 | — | 2026-12-04T23:07:44.556Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-872849e6d6be72bdb2f7 | 200 | 1 | 2026-12-04T23:07:53.310Z | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-872849e6d6be72bdb2f7 | 200 | 1 | 2026-12-04T23:07:53.310Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-872849e6d6be72bdb2f7 | 200 | 1 | 2026-12-04T23:07:53.310Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/users/cmx9lgori0004ig7wyl378gwo | 200 | — | 2026-12-04T23:07:53.310Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx9lgori0004ig7wyl378gwo | 200 | — | 2026-12-04T23:07:53.310Z | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-04T23:08:00.013Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:06:49.771Z | false | 57 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:06:49.771Z | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:06:49.771Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:06:49.766Z | false | 14 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:06:49.766Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:06:49.766Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 18 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 0 | 2026-12-04T23:08:00.615Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:08:01.170Z | false | 17 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-04T23:08:01.182Z | false | 24 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 0 | — | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-requests | 200 | 0 | 2026-12-04T23:08:01.245Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lflhy02fpigj0qeljepse | 200 | 50 | 2026-12-04T23:08:01.255Z | false | 17 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9lflhy02fpigj0qeljepse | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lflhy02fpigj0qeljepse | 200 | 0 | 2026-12-04T23:08:01.292Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-04T23:08:01.330Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:08:01.765Z | — | 22 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:06:50.654Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:06:50.654Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:06:50.654Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:08:03.583Z | false | 18 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9lgwov02k8igj03lcd3xxj | 200 | — | 2026-12-04T23:08:03.583Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lgwov02k8igj03lcd3xxj/results | 200 | 0 | 2026-12-04T23:08:03.583Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lgwov02k8igj03lcd3xxj/results | 200 | 0 | 2026-12-04T23:08:03.583Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments/cmx9lgwov02k8igj03lcd3xxj/results | 200 | 0 | 2026-12-04T23:08:03.583Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-04T23:08:04.280Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/experiments/cmx9lgwov02k8igj03lcd3xxj/events | 202 | — | — | false | 17 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/experiments | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/experiments | 200 | 0 | 2026-12-04T23:08:04.835Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/experiments/cmx9lgwov02k8igj03lcd3xxj/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | 2026-12-04T23:08:05.408Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:08:05.427Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/releases?version=0.0.0-audit.probe110aab309353dcea | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/releases?version=0.0.0-audit.probe110aab309353dcea | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/releases?version=0.0.0-audit.probe110aab309353dcea | 200 | 0 | 2026-12-04T23:08:06.052Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/releases/cmx9lgyk002kjigj062furcvj/seen | 404 | — | — | — | 15 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/translations | 200 | 0 | — | false | 29 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:06:50.696Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:06:50.696Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/narration | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/coverage | 404 | — | — | — | 23 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:08:09.645Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 28 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:08:09.694Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | 2026-12-04T23:08:09.750Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:08:10.233Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/analytics-settings | 200 | — | — | false | 348 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/analytics-settings | 200 | — | 2026-12-04T23:07:53.888Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/feedback | 201 | — | 2026-12-04T23:08:11.439Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/feature-flags | 200 | 49 | 2026-12-04T23:08:04.254Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lflhy02fpigj0qeljepse&paired=true&online=true | 200 | 1 | 2026-12-04T23:08:12.043Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lflhy02fpigj0qeljepse&paired=true&online=true | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9lflhy02fpigj0qeljepse&paired=true&online=true | 200 | 0 | 2026-12-04T23:08:12.088Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a | 200 | — | 2026-12-04T23:08:12.043Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a | 200 | — | 2026-12-04T23:08:12.043Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a | 200 | — | 2026-12-04T23:08:12.043Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:08:12.665Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9lh3p502lmigj032zzjgtn | 200 | — | 2026-12-04T23:08:12.665Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lgvac02jzigj0n92r1a7a | 200 | 1 | 2026-12-04T23:08:12.665Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lgvac02jzigj0n92r1a7a | 200 | 1 | 2026-12-04T23:08:12.665Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lgvac02jzigj0n92r1a7a | 200 | 1 | 2026-12-04T23:08:12.665Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9lh3p502lmigj032zzjgtn | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:08:14.483Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:08:14.483Z | false | 14 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 0 | — | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 0 | 2026-12-04T23:08:14.534Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/broadcasts | 200 | 1 | 2026-12-04T23:08:14.483Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/broadcasts | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/broadcasts | 200 | 0 | 2026-12-04T23:08:14.560Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9lh53m02m0igj09ac85bxm | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9lgoro0005ig7w37yl0vaj | 200 | — | 2026-12-04T23:08:15.705Z | false | 30 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:08:15.705Z | false | 16 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 0 | — | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 0 | 2026-12-04T23:08:15.773Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9lgoro0005ig7w37yl0vaj | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:08:11.439Z | false | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 0 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feedback | 200 | 0 | 2026-12-04T23:08:16.368Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9lgors0007ig7wpjuql3jm | 200 | — | 2026-12-04T23:07:53.321Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9lgvac02jzigj0n92r1a7a/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9lgvac02jzigj0n92r1a7a/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices/cmx9lgvac02jzigj0n92r1a7a/log-consents | 200 | 0 | 2026-12-04T23:08:16.934Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/devices/cmx9lgvac02jzigj0n92r1a7a/log-consents | 201 | — | 2026-12-04T23:08:17.505Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 202 | — | 2026-12-04T23:08:18.126Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 200 | 1 | 2026-12-04T23:08:18.126Z | false | 20 | pass | pass |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 200 | 0 | 2026-12-04T23:08:18.200Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 200 | 1 | 2026-12-04T23:08:18.126Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests | 200 | 0 | 2026-12-04T23:08:18.245Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests/cmx9lh7wu02mwigj00jqj9bi4/result | 200 | — | — | false | 21 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests/cmx9lh7wu02mwigj00jqj9bi4 | 200 | 1 | 2026-12-04T23:08:18.126Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests/cmx9lh7wu02mwigj00jqj9bi4 | 200 | 0 | 2026-12-04T23:08:18.126Z | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9lgvac02jzigj0n92r1a7a/log-requests/cmx9lh7wu02mwigj00jqj9bi4 | 200 | 0 | 2026-12-04T23:08:18.126Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/devices/cmx9lgvac02jzigj0n92r1a7a/log-consents/cmx9lh7fl02msigj073vlp1wb | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 36 | pass | pass |
| GET /api/v1/catalog/features | 200 | 0 | — | false | 28 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/features | 200 | 0 | 2026-12-04T23:08:19.572Z | false | 190 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 24 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-04T23:08:19.803Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 24 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 33 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-04T23:08:19.914Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/map | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/map | 200 | 0 | 2026-12-04T23:08:19.960Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-04T23:08:19.992Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 22 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:06:48.688Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-04T23:08:20.076Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-04T23:08:20.106Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 46 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 34 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-04T23:08:26.854Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 384 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 349 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-04T23:08:28.554Z | false | 396 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:08:29.832Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/status | 200 | — | 2026-12-04T23:08:29.832Z | — | 8 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/status | 200 | — | 2026-12-04T23:08:29.832Z | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/status | 200 | — | 2026-12-04T23:08:29.832Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:08:29.832Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices | 200 | 0 | 2026-12-04T23:08:31.101Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/devices/cmx9lhgxz02ndigj0eeqn6q46 | 200 | — | 2026-12-04T23:08:29.832Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/display-settings | 200 | 11 | 2026-12-04T23:08:31.035Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/display-settings | 200 | 11 | — | — | 32 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/feed | 200 | 87 | 2026-12-04T23:08:32.292Z | false | 623 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/feed | 200 | 87 | 2026-12-04T23:08:32.292Z | false | 92 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/feed | 200 | 87 | 2026-12-04T23:08:32.292Z | false | 393 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/events | 202 | — | — | — | 58 | pass | pass |
| POST /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:08:34.111Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices | 200 | 0 | 2026-12-04T23:08:34.157Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/actions | 201 | — | 2026-12-04T23:08:34.719Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/actions | 200 | 1 | 2026-12-04T23:08:34.719Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/actions | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/actions | 200 | 0 | 2026-12-04T23:08:34.757Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/actions/cmx9lhkpq02nligj0qzaj2w0n/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lhgxz02ndigj0eeqn6q46/update?version=7.0.0&channel=stable | 200 | — | 2026-12-04T23:08:35.344Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:06:49.279Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/device-releases | 200 | 0 | 2026-12-04T23:08:35.381Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:06:49.279Z | — | 15 | pass | pass · Unchanged active state. |
| GET /api/v1/s/0b_SambjlqsS | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 52 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 53 | pass | pass · Selected empty state; native response. |
| DELETE /api/v1/me/devices/cmx9lhgxz02ndigj0eeqn6q46 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 292 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 279 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 288 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 430 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:06:50.696Z | false | 20 | pass | pass |
| GET /api/v1/events | 200 | 0 | — | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events | 200 | 0 | 2026-12-04T23:06:50.842Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9lfaoo005uigj0xhtlu5w5/briefing?language=et | 200 | 4 | — | false | 24 | pass | pass |
| GET /api/v1/events/cmx9lfaoo005uigj0xhtlu5w5/briefing?language=et | 200 | 4 | — | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9lfaoo005uigj0xhtlu5w5/briefing?language=et | 200 | 4 | 2026-12-04T23:06:48.582Z | false | 24 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9lfaoo005uigj0xhtlu5w5/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass |
| GET /api/v1/events/cmx9lfaoo005uigj0xhtlu5w5/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9lfaoo005uigj0xhtlu5w5/briefing?language=en | 200 | 4 | 2026-12-04T23:06:48.582Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:06:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | 2026-12-04T23:06:39.612Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:06:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | 2026-12-04T23:06:39.627Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | 2026-12-04T23:06:39.648Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | 2026-12-04T23:06:39.657Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | 2026-12-04T23:06:39.673Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | 2026-12-04T23:06:39.711Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 63 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 55 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-04T23:06:39.975Z | false | 58 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 25 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-04T23:06:39.604Z | false | 24 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-04T23:06:40.342Z | false | 13 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 25 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 23 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-04T23:06:39.604Z | false | 27 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:46:39.378Z | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 0 | 2026-12-04T23:06:39.598Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:06:39.604Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 8 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 70 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | FAIL | FAIL · Selected empty state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:08:42.654Z | false | 10 | FAIL | FAIL · Selected empty state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:06:48.579Z | false | 9 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 5 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:06:48.584Z | false | 8 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 4 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| COVERAGE GET /api/v1/me/automations/savings | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/markets/heatmap | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/markets/movers | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/markets/compare | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/markets/whatif | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/markets/search | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |

Passed 790/814. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
