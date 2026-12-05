# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-empty)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 64 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 14 | pass | pass |
| GET /api/v1/health | 200 | 12 | — | — | 10 | pass | pass · Selected empty state; native response. |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 560 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 165 | pass | pass · Selected empty state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:09:46.633Z | false | 323 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:09:46.834Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 112 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 342 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:09:38.119Z | false | 14 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-05T03:09:38.119Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-05T03:09:38.119Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:09:32.945Z | false | 27 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-05T03:09:32.945Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-05T03:09:32.945Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:09:47.723Z | false | 138 | pass | pass |
| GET /api/v1/settings/schema | 200 | 0 | 2026-12-05T03:09:47.723Z | false | 26 | pass | pass · Selected empty state; native response. |
| GET /api/v1/settings/schema | 200 | 0 | 2026-12-05T03:09:47.723Z | false | 48 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 47 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:09:48.000Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:09:48.016Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:09:48.037Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:09:21.115Z | false | 13 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?limit=20 | 200 | 0 | 2026-12-05T03:09:17.588Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:09:21.115Z | false | 11 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | 2026-12-05T03:09:17.588Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 11 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 0 | — | false | 27 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=today | 200 | 0 | 2026-12-05T03:09:18.789Z | false | 34 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | — | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | 2026-12-05T03:09:18.826Z | false | 32 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 24 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:09:48.407Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | 2026-12-05T03:09:19.325Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:09:48.457Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:09:17.555Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:09:17.555Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:09:17.555Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:09:21.115Z | false | 24 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:09:21.115Z | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:09:21.115Z | false | 30 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:09:48.630Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:09:48.664Z | false | 89 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 0 | 2026-12-05T03:09:48.737Z | false | 45 | pass | pass · Selected empty state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 0 | 2026-12-05T03:09:48.798Z | false | 69 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:09:48.868Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 42 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:09:18.789Z | false | 65 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:09:49.134Z | false | 41 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:09:49.219Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | 2026-12-05T03:09:34.319Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | 2026-12-05T03:09:18.751Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 122 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 114 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 117 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:09:49.639Z | false | 4 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 377 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 305 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:09:50.590Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:09:50.898Z | false | 19 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:09:50.916Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 0 | 2026-12-05T03:09:50.932Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/client-errors | 200 | 0 | 2026-12-05T03:09:50.946Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:09:50.965Z | false | 18 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:09:50.981Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:09:50.997Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:09:51.039Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:09:21.115Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 200 | 0 | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/saved | 200 | 0 | 2026-12-05T03:09:52.133Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:09:53.326Z | — | 11 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:09:53.326Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:09:53.326Z | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:09:53.326Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:09:53.542Z | false | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-05T03:09:53.722Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9u3wna0001igfwz3jxjke6 | 200 | — | 2026-12-05T03:09:53.542Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9u3wha02fzigbsyhg0q4cb | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/portfolio | 200 | 0 | 2026-12-05T03:09:56.412Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9u3ytw02g1igbsoiue6rpg | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9u3ytw02g1igbsoiue6rpg | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| GET /api/v1/me/stops | 200 | 0 | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/stops | 200 | 0 | 2026-12-05T03:09:58.224Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 237 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 33 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 113 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:09:59.404Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 0 | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/history | 200 | 0 | 2026-12-05T03:09:59.439Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:09:17.555Z | false | 17 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/recommendations | 200 | 0 | 2026-12-05T03:09:59.493Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:10:00.627Z | — | 16 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:10:00.627Z | — | 7 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:10:00.627Z | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:10:00.627Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9u424202g5igbs74go22vo | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/jobs | 200 | 0 | 2026-12-05T03:10:01.280Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/status | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/status | 200 | 0 | 2026-12-05T03:10:01.322Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 0 | 2026-12-05T03:10:01.360Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 35 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:09:35.716Z | true | 88 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 0 | — | true | 71 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feeds | 200 | 0 | 2026-12-05T03:10:01.637Z | true | 73 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/layers | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers | 200 | 0 | 2026-12-05T03:10:01.663Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 10 | pass | pass |
| GET /api/v1/layers/natural | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/natural | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/disasters | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 14 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 45 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/wildfires | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/news-events | 200 | 0 | 2026-12-05T03:09:35.896Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 12 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/conflict | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:09:34.075Z | false | 8 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/ships | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/cables | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/energy | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:09:33.364Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:09:33.000Z | false | 15 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 0 | 2026-12-05T03:09:33.700Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:09:33.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:09:33.000Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:09:33.000Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 17 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/incidents | 200 | 0 | 2026-12-05T03:10:02.298Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/ships | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 53 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 35 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:09:33.364Z | false | 128 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:09:35.716Z | false | 54 | pass | pass |
| GET /api/v1/countries/EE | 200 | 0 | 2026-12-05T03:09:33.364Z | false | 53 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:09:33.364Z | false | 118 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:09:21.115Z | false | 20 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-05T03:09:21.115Z | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-05T03:09:21.115Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:09:34.319Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:09:34.319Z | false | 11 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:09:34.319Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:09:34.319Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T03:09:34.434Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:09:34.319Z | false | 15 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:09:34.319Z | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:09:34.319Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:09:33.364Z | false | 11 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/commodities | 200 | 0 | 2026-12-05T03:09:33.651Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:09:33.364Z | false | 9 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:09:33.364Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:09:33.364Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:09:33.621Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:09:33.636Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:09:35.896Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796439600/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:10:03.471Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:10:03.471Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alert-rules | 200 | 0 | 2026-12-05T03:10:03.494Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:10:03.471Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9u44b202gvigbsqdxn33jh | 200 | — | 2026-12-05T03:10:03.471Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:10:04.739Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-05T03:10:04.776Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/notifications/cmx9u45ab0003igfwthoxi8w9/read | 200 | — | 2026-12-05T03:10:04.739Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:10:04.739Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 8 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 16 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:10:06.512Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9u46nj02gxigbsj0wpcq7j | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:10:07.728Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:10:08.976Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:10:08.992Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:10:09.011Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:10:09.028Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:10:09.045Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:10:09.064Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:10:09.092Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:10:09.573Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:10:10.181Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/17122505-719f-4ad3-a21f-620250346d2b | 200 | 0 | 2026-12-05T03:10:10.172Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/17122505-719f-4ad3-a21f-620250346d2b | 200 | 0 | 2026-12-05T03:10:10.172Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly/17122505-719f-4ad3-a21f-620250346d2b | 200 | 0 | 2026-12-05T03:10:10.172Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/actions/4ff4f7a7-db37-4c1f-823e-aa428a5b5371 | 200 | — | 2026-12-05T03:10:09.573Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/4ff4f7a7-db37-4c1f-823e-aa428a5b5371 | 200 | — | 2026-12-05T03:10:09.573Z | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/actions/4ff4f7a7-db37-4c1f-823e-aa428a5b5371 | 200 | — | 2026-12-05T03:10:09.573Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/17122505-719f-4ad3-a21f-620250346d2b/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 7 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/home | 200 | — | 2026-12-05T03:10:10.172Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/home | 200 | — | 2026-12-05T03:10:10.172Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/home | 200 | 2 | 2026-12-05T03:10:10.172Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/automations/audit-missing/override | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:10:15.625Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/home-commands/claim | 200 | — | — | false | 27 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9u47lc02gyigbs6hypoh2e/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/17122505-719f-4ad3-a21f-620250346d2b | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:10:18.661Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:10:18.661Z | false | 7 | pass | pass |
| GET /api/v1/me/households | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/households | 200 | 0 | 2026-12-05T03:10:18.692Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru | 200 | 0 | 2026-12-05T03:10:18.661Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru | 200 | 0 | 2026-12-05T03:10:18.661Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru | 200 | 1 | 2026-12-05T03:10:18.661Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/households/cmx9u4g1102h0igbsfcvr76ru | 200 | — | 2026-12-05T03:10:18.661Z | false | 25 | pass | pass |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/space | 200 | — | 2026-12-05T03:10:18.661Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/space | 200 | — | 2026-12-05T03:10:18.661Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/space | 200 | 0 | 2026-12-05T03:10:18.661Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/invites | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/invites | 200 | 0 | 2026-12-05T03:10:19.331Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/invites | 202 | — | 2026-12-05T03:10:19.872Z | false | 18 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/lists | 201 | — | 2026-12-05T03:10:22.910Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/lists/cmx9u4jb102h2igbsvil02vla | 200 | — | 2026-12-05T03:10:22.910Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/lists/cmx9u4jb102h2igbsvil02vla/items | 201 | — | 2026-12-05T03:10:24.128Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/lists/cmx9u4jb102h2igbsvil02vla/items/cmx9u4k8v02h4igbszm29bm98 | 200 | — | 2026-12-05T03:10:24.128Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/notes | 201 | — | 2026-12-05T03:10:25.335Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/notes/cmx9u4l6f02h6igbs4cm0jlcj | 200 | — | 2026-12-05T03:10:25.335Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/reminders | 201 | — | 2026-12-05T03:10:26.545Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/reminders/cmx9u4m4002h8igbspaqn5zuf | 200 | — | 2026-12-05T03:10:26.545Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:10:28.362Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/devices/cmx9u4nih02h9igbsd677sa6n | 200 | — | 2026-12-05T03:10:18.661Z | false | 30 | pass | pass |
| GET /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/household | 200 | — | 2026-12-05T03:10:26.545Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/household | 200 | — | 2026-12-05T03:10:26.545Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/household | 200 | 1 | 2026-12-05T03:10:26.545Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/agenda | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/agenda | 200 | 0 | 2026-12-05T03:10:30.289Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u4nih02h9igbsd677sa6n/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/devices/cmx9u4nih02h9igbsd677sa6n | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:10:31.413Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:10:31.433Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:10:31.981Z | false | 31 | pass | pass |
| DELETE /api/v1/me/parcels/3cafff5b-95cd-4c4c-9053-9be12cdafb2d | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:10:32.609Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:10:32.645Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:10:33.200Z | false | 63 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 37 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-05T03:10:33.271Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/calendars/connections/fb702f2f-5064-45e7-8ba4-1f632aad4c2b | 200 | — | 2026-12-05T03:10:33.200Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/fb702f2f-5064-45e7-8ba4-1f632aad4c2b/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 14 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/fb702f2f-5064-45e7-8ba4-1f632aad4c2b | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/lists/cmx9u4jb102h2igbsvil02vla/items/cmx9u4k8v02h4igbszm29bm98 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/lists/cmx9u4jb102h2igbsvil02vla | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/notes/cmx9u4l6f02h6igbs4cm0jlcj | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru/reminders/cmx9u4m4002h8igbspaqn5zuf | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9u4g1102h0igbsfcvr76ru | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 89 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | — | false | 89 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T03:09:34.261Z | false | 92 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:10:40.787Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 79 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 79 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | 2026-12-05T03:09:34.261Z | false | 80 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 77 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | 2026-12-05T03:09:34.261Z | false | 86 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 80 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 76 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | 2026-12-05T03:09:34.261Z | false | 77 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 149 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 155 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-05T03:09:34.261Z | false | 137 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:10:41.994Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:10:42.014Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:10:42.078Z | false | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:10:33.192Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:10:42.107Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 34 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/analytics | 200 | 0 | 2026-12-05T03:10:43.276Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:10:43.374Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:10:43.412Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:10:43.894Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected empty state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:10:44.496Z | false | 3 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | 2026-12-05T03:10:45.673Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:10:45.065Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 0 | 2026-12-05T03:10:45.715Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/572d2131-74df-4046-b192-a0b88dd14089 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:10:46.879Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:10:46.879Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feedback | 200 | 0 | 2026-12-05T03:10:46.903Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9u51su02i5igbsuty2ekdp/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 16 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u3twd02fpigbsvzkc8bdk | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u3twd02fpigbsvzkc8bdk | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u3twd02fpigbsvzkc8bdk | 200 | — | 2026-12-05T03:10:33.192Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-c1b9bdf2df48419dc15e | 200 | 1 | 2026-12-05T03:10:42.057Z | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-c1b9bdf2df48419dc15e | 200 | 1 | 2026-12-05T03:10:42.057Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-c1b9bdf2df48419dc15e | 200 | 1 | 2026-12-05T03:10:42.057Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/users/cmx9u4y2x0004igfw5dncbr9p | 200 | — | 2026-12-05T03:10:42.057Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx9u4y2x0004igfw5dncbr9p | 200 | — | 2026-12-05T03:10:42.057Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 25 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:10:48.764Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 44 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 13 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 15 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 0 | 2026-12-05T03:10:49.347Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:10:49.913Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T03:10:49.926Z | false | 25 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 0 | — | false | 26 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-requests | 200 | 0 | 2026-12-05T03:10:50.000Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9u3twd02fpigbsvzkc8bdk | 200 | 50 | 2026-12-05T03:10:50.011Z | false | 23 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9u3twd02fpigbsvzkc8bdk | 200 | 0 | — | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9u3twd02fpigbsvzkc8bdk | 200 | 0 | 2026-12-05T03:10:50.059Z | false | 19 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:10:50.104Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:10:50.514Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T03:09:35.666Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T03:09:35.666Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T03:09:35.666Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:10:52.337Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9u560g02kgigbs36nsc0cp | 200 | — | 2026-12-05T03:10:52.337Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9u560g02kgigbs36nsc0cp/results | 200 | 0 | 2026-12-05T03:10:52.337Z | false | 26 | pass | pass |
| GET /api/v1/admin/experiments/cmx9u560g02kgigbs36nsc0cp/results | 200 | 0 | 2026-12-05T03:10:52.337Z | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments/cmx9u560g02kgigbs36nsc0cp/results | 200 | 0 | 2026-12-05T03:10:52.337Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:10:53.043Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/experiments/cmx9u560g02kgigbs36nsc0cp/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/experiments | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/experiments | 200 | 0 | 2026-12-05T03:10:53.592Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/experiments/cmx9u560g02kgigbs36nsc0cp/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | 2026-12-05T03:10:54.166Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:10:54.187Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/releases?version=0.0.0-audit.probec4904b183d16f904 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/releases?version=0.0.0-audit.probec4904b183d16f904 | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/releases?version=0.0.0-audit.probec4904b183d16f904 | 200 | 0 | 2026-12-05T03:10:54.821Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/releases/cmx9u57w002krigbss4o6jjg1/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/translations | 200 | 0 | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:09:35.716Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:09:35.716Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/narration | 200 | — | — | false | 26 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/story-summary | 404 | — | — | — | 18 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 15 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:10:58.415Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 29 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:10:58.466Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | 2026-12-05T03:10:58.521Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:10:59.013Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/analytics-settings | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/analytics-settings | 200 | — | — | false | 376 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/analytics-settings | 200 | — | 2026-12-05T03:10:42.644Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/feedback | 201 | — | 2026-12-05T03:11:00.220Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/feature-flags | 200 | 49 | — | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/feature-flags | 200 | 49 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/feature-flags | 200 | 49 | 2026-12-05T03:10:53.016Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9u3twd02fpigbsvzkc8bdk&paired=true&online=true | 200 | 1 | 2026-12-05T03:11:00.816Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9u3twd02fpigbsvzkc8bdk&paired=true&online=true | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9u3twd02fpigbsvzkc8bdk&paired=true&online=true | 200 | 0 | 2026-12-05T03:11:00.876Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x | 200 | — | 2026-12-05T03:11:00.816Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x | 200 | — | 2026-12-05T03:11:00.816Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x | 200 | — | 2026-12-05T03:11:00.816Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:11:01.536Z | false | 135 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9u5d3z02luigbsl8f37vtj | 200 | — | 2026-12-05T03:11:01.536Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9u54lu02k7igbsukidn19x | 200 | 1 | 2026-12-05T03:11:01.536Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9u54lu02k7igbsukidn19x | 200 | 1 | 2026-12-05T03:11:01.536Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9u54lu02k7igbsukidn19x | 200 | 1 | 2026-12-05T03:11:01.536Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9u5d3z02luigbsl8f37vtj | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:11:03.226Z | false | 20 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:11:03.226Z | false | 14 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 0 | 2026-12-05T03:11:03.278Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/broadcasts | 200 | 1 | 2026-12-05T03:11:03.226Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/broadcasts | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/broadcasts | 200 | 0 | 2026-12-05T03:11:03.308Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9u5eey02m8igbs01ot6jdj | 204 | — | — | — | 14 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9u4y320005igfw8c0rznsf | 200 | — | 2026-12-05T03:11:04.438Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:11:04.438Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 0 | — | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 0 | 2026-12-05T03:11:04.513Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9u4y320005igfw8c0rznsf | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:11:00.220Z | false | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 0 | — | false | 24 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feedback | 200 | 0 | 2026-12-05T03:11:05.113Z | false | 25 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9u4y360007igfwggu90ft4 | 200 | — | 2026-12-05T03:10:42.066Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9u54lu02k7igbsukidn19x/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9u54lu02k7igbsukidn19x/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices/cmx9u54lu02k7igbsukidn19x/log-consents | 200 | 0 | 2026-12-05T03:11:05.674Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/devices/cmx9u54lu02k7igbsukidn19x/log-consents | 201 | — | 2026-12-05T03:11:06.248Z | false | 12 | pass | pass |
| POST /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 202 | — | 2026-12-05T03:11:06.859Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 200 | 1 | 2026-12-05T03:11:06.859Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 200 | 0 | 2026-12-05T03:11:06.907Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 200 | 1 | 2026-12-05T03:11:06.859Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u54lu02k7igbsukidn19x/log-requests | 200 | 0 | 2026-12-05T03:11:06.942Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u54lu02k7igbsukidn19x/log-requests/cmx9u5h7v02n4igbspcpkroxc/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests/cmx9u5h7v02n4igbspcpkroxc | 200 | 1 | 2026-12-05T03:11:06.859Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests/cmx9u5h7v02n4igbspcpkroxc | 200 | 0 | 2026-12-05T03:11:06.859Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9u54lu02k7igbsukidn19x/log-requests/cmx9u5h7v02n4igbspcpkroxc | 200 | 0 | 2026-12-05T03:11:06.859Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/devices/cmx9u54lu02k7igbsukidn19x/log-consents/cmx9u5gqv02n0igbsxdij3pfm | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 32 | pass | pass |
| GET /api/v1/catalog/features | 200 | 0 | — | false | 30 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/features | 200 | 0 | 2026-12-05T03:11:08.290Z | false | 191 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 25 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:11:08.511Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:11:08.590Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/map | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/map | 200 | 0 | 2026-12-05T03:11:08.618Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:11:08.637Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:09:33.364Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:11:08.695Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:11:08.724Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 45 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:11:15.463Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 388 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 420 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:11:17.236Z | false | 406 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 15 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:11:18.506Z | — | 24 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:11:20.342Z | false | 43 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:11:20.359Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 0 | 2026-12-05T03:11:20.372Z | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/images | 200 | 0 | 2026-12-05T03:11:20.388Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/images/63da6e8c-c827-4fcc-8184-129ea791f61a | 200 | — | 2026-12-05T03:11:20.924Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/63da6e8c-c827-4fcc-8184-129ea791f61a/url | 200 | — | 2026-12-05T03:11:20.924Z | false | 29 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=63da6e8c-c827-4fcc-8184-129ea791f61a&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=63da6e8c-c827-4fcc-8184-129ea791f61a&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:11:20.924Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=63da6e8c-c827-4fcc-8184-129ea791f61a&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:11:20.924Z | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/img/info?assetId=63da6e8c-c827-4fcc-8184-129ea791f61a&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:11:20.924Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/images/63da6e8c-c827-4fcc-8184-129ea791f61a/url | 200 | — | 2026-12-05T03:11:20.924Z | false | 33 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=63da6e8c-c827-4fcc-8184-129ea791f61a&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/images | 200 | 1 | 2026-12-05T03:11:22.197Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/images | 200 | 0 | 2026-12-05T03:11:22.212Z | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/images | 200 | 0 | 2026-12-05T03:11:22.232Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u5q7e02nligbstuxntlei/images/63da6e8c-c827-4fcc-8184-129ea791f61a/url | 200 | — | 2026-12-05T03:11:20.924Z | false | 31 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/63da6e8c-c827-4fcc-8184-129ea791f61a | 204 | — | — | — | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:11:23.952Z | false | 22 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/status | 200 | — | 2026-12-05T03:11:18.506Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/status | 200 | — | 2026-12-05T03:11:18.506Z | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/status | 200 | — | 2026-12-05T03:11:18.506Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:11:18.506Z | false | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices | 200 | 0 | 2026-12-05T03:11:24.023Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/devices/cmx9u5q7e02nligbstuxntlei | 200 | — | 2026-12-05T03:11:18.506Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/display-settings | 200 | 11 | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/display-settings | 200 | 11 | 2026-12-05T03:11:19.712Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/devices/cmx9u5q7e02nligbstuxntlei/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/feed | 200 | 87 | 2026-12-05T03:11:25.179Z | false | 632 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/feed | 200 | 87 | 2026-12-05T03:11:25.179Z | false | 120 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/feed | 200 | 87 | 2026-12-05T03:11:25.179Z | false | 554 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u5q7e02nligbstuxntlei/events | 202 | — | — | — | 64 | pass | pass |
| POST /api/v1/devices/cmx9u5q7e02nligbstuxntlei/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:11:27.233Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices | 200 | 0 | 2026-12-05T03:11:27.276Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u5q7e02nligbstuxntlei/actions | 201 | — | 2026-12-05T03:11:27.847Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/actions | 200 | 1 | 2026-12-05T03:11:27.847Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/actions | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/actions | 200 | 0 | 2026-12-05T03:11:27.878Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9u5q7e02nligbstuxntlei/actions/cmx9u5xev02nvigbsriw5ajig/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9u5q7e02nligbstuxntlei/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:11:28.483Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 14 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/device-releases | 200 | 0 | 2026-12-05T03:11:28.528Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 12 | pass | pass · Unchanged active state. |
| GET /api/v1/s/ezWFzXZ2DTqK | 302 | — | — | — | 20 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 57 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 49 | pass | pass · Selected empty state; native response. |
| DELETE /api/v1/me/devices/cmx9u5q7e02nligbstuxntlei | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 317 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 291 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 308 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 443 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:09:35.716Z | false | 22 | pass | pass |
| GET /api/v1/events | 200 | 0 | — | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events | 200 | 0 | 2026-12-05T03:09:35.896Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:09:33.242Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:09:33.242Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:09:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | 2026-12-05T03:09:21.444Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:09:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | 2026-12-05T03:09:21.459Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | 2026-12-05T03:09:21.483Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | 2026-12-05T03:09:21.493Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | 2026-12-05T03:09:21.514Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | 2026-12-05T03:09:21.565Z | false | 30 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 64 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 0 | — | false | 60 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 0 | 2026-12-05T03:09:21.975Z | false | 67 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 0 | — | false | 27 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 0 | 2026-12-05T03:09:21.434Z | false | 31 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 0 | 2026-12-05T03:09:22.499Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 0 | — | false | 26 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 0 | 2026-12-05T03:09:21.434Z | false | 30 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:49:21.115Z | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 0 | 2026-12-05T03:09:21.422Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:09:21.434Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 0 | 2026-12-05T03:09:21.483Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 74 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 13 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 6 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 5 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
