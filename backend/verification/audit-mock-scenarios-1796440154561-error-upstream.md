# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-error-upstream)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 53 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 19 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /health/ready | 200 | — | — | — | 62 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 196 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 178 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 257 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 329 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:14:26.459Z | false | 16 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:14:23.369Z | false | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:09:47.723Z | false | 31 | pass | pass |
| GET /api/v1/settings/schema | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/settings/schema | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass |
| GET /api/v1/i18n/et | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/i18n/et | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:14:09.266Z | false | 12 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:14:09.266Z | false | 10 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 12 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 37 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 28 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:14:04.971Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:14:09.266Z | false | 22 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 8 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:14:35.606Z | false | 77 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 50 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 56 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 240 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 241 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 251 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 432 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 349 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/auth/me | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/auth/me | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:14:38.024Z | false | 18 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:14:38.048Z | false | 17 | pass | pass |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:14:38.119Z | false | 22 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| GET /api/v1/me/preferences | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/preferences | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 43 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:14:09.266Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:14:40.441Z | — | 25 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:14:40.441Z | — | 6 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:14:40.768Z | false | 12 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9ua29s0001igbkxp0isxgi | 200 | — | 2026-12-05T03:14:40.768Z | — | 43 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9ua20p07s3igbsgdv3c33h | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 21 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9ua4cz07s5igbsewd5b33y | 200 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9ua4cz07s5igbsewd5b33y | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 207 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 146 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 161 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:14:46.516Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:14:04.971Z | false | 19 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:14:47.742Z | — | 24 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:14:47.742Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9ua7ni07s9igbs1hef8n39 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 4 | 2026-12-05T03:13:21.590Z | — | 18 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/status | 200 | 4 | 2026-12-05T03:13:21.590Z | false | 28 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 29 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 46 | pass | pass |
| GET /metrics | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:14:23.353Z | true | 84 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 89 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 98 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 15 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 9 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 14 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 11 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:14:22.174Z | false | 9 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:14:20.830Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:14:20.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:14:20.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 15 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:14:20.830Z | false | 50 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 52 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:14:23.399Z | false | 75 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 57 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 77 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:14:09.266Z | false | 21 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/transport/ferries | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:14:22.378Z | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/roads | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:14:22.378Z | false | 13 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:14:20.830Z | false | 11 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:14:20.830Z | false | 8 | pass | pass |
| GET /api/v1/signals/predictions | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796440200/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:14:50.543Z | — | 20 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:14:50.543Z | false | 6 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:14:50.543Z | — | 21 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9ua9tb07szigbs5963tjwt | 200 | — | 2026-12-05T03:14:50.543Z | — | 22 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:14:51.810Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/notifications/cmx9uaash0003igbk91chvtra/read | 200 | — | 2026-12-05T03:14:51.810Z | — | 37 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:14:51.810Z | false | 25 | pass | pass · Replay strictly after Last-Event-ID 144 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 13 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:14:53.582Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9uac5q07t1igbsi434sbxm | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:14:54.803Z | — | 32 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:14:56.648Z | false | 69 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:14:57.261Z | false | 74 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/2f009d6c-6e41-458b-9662-a32b74435f17 | 200 | 0 | 2026-12-05T03:14:57.238Z | false | 11 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/2f009d6c-6e41-458b-9662-a32b74435f17 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly/2f009d6c-6e41-458b-9662-a32b74435f17 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/actions/07a358f2-1c23-4088-bb0c-f3f45f62bac6 | 200 | — | 2026-12-05T03:14:56.648Z | false | 8 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/07a358f2-1c23-4088-bb0c-f3f45f62bac6 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/actions/07a358f2-1c23-4088-bb0c-f3f45f62bac6 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 41 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/2f009d6c-6e41-458b-9662-a32b74435f17/switch | 409 | — | — | — | 31 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 32 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 35 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/home | 200 | — | 2026-12-05T03:14:57.238Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/home | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/home | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/home/actions | 409 | — | — | — | 49 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:15:02.679Z | false | 31 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/home-commands/claim | 200 | — | — | false | 28 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9uad3n07t2igbsxti3nfpj/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/2f009d6c-6e41-458b-9662-a32b74435f17 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:15:05.700Z | false | 21 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:15:05.700Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s | 200 | 0 | 2026-12-05T03:15:05.700Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/households/cmx9ualib07t4igbs99tayu6s | 200 | — | 2026-12-05T03:15:05.700Z | false | 60 | pass | pass |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s/space | 200 | — | 2026-12-05T03:15:05.700Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s/space | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s/space | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s/invites | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmx9ualib07t4igbs99tayu6s/invites | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/invites | 202 | — | 2026-12-05T03:15:06.913Z | false | 21 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/invites/missing | 204 | — | — | — | 32 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/transfer | 400 | — | — | — | 6 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/lists | 201 | — | 2026-12-05T03:15:09.954Z | false | 47 | pass | pass |
| PATCH /api/v1/households/cmx9ualib07t4igbs99tayu6s/lists/cmx9uaosi07t6igbsotxjh3ju | 200 | — | 2026-12-05T03:15:09.954Z | false | 56 | pass | pass |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/lists/cmx9uaosi07t6igbsotxjh3ju/items | 201 | — | 2026-12-05T03:15:11.173Z | false | 41 | pass | pass |
| PATCH /api/v1/households/cmx9ualib07t4igbs99tayu6s/lists/cmx9uaosi07t6igbsotxjh3ju/items/cmx9uapqc07t8igbsy0e5puzc | 200 | — | 2026-12-05T03:15:11.173Z | false | 54 | pass | pass |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/notes | 201 | — | 2026-12-05T03:15:12.391Z | false | 42 | pass | pass |
| PATCH /api/v1/households/cmx9ualib07t4igbs99tayu6s/notes/cmx9uaqo607taigbswojzgvvq | 200 | — | 2026-12-05T03:15:12.391Z | false | 42 | pass | pass |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/reminders | 201 | — | 2026-12-05T03:15:13.597Z | false | 49 | pass | pass |
| PATCH /api/v1/households/cmx9ualib07t4igbs99tayu6s/reminders/cmx9uarlp07tcigbsgzdipd1o | 200 | — | 2026-12-05T03:15:13.597Z | false | 44 | pass | pass |
| POST /api/v1/households/cmx9ualib07t4igbs99tayu6s/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:15:15.406Z | — | 40 | pass | pass |
| PUT /api/v1/households/cmx9ualib07t4igbs99tayu6s/devices/cmx9uaszx07tdigbsplkvrzv4 | 200 | — | 2026-12-05T03:15:05.700Z | false | 77 | pass | pass |
| GET /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/household | 200 | — | 2026-12-05T03:15:13.597Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/household | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/household | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/agenda | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/agenda | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uaszx07tdigbsplkvrzv4/household/actions | 200 | — | — | false | 70 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/devices/cmx9uaszx07tdigbsplkvrzv4 | 204 | — | — | — | 79 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:15:19.062Z | false | 75 | pass | pass |
| DELETE /api/v1/me/parcels/ab84112c-41d8-4847-8041-80870e36ac45 | 204 | — | — | — | 57 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:15:20.274Z | false | 123 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 59 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/calendars/connections/c1001c36-d016-4271-9776-924b8b38c244 | 200 | — | 2026-12-05T03:15:20.274Z | false | 60 | pass | pass |
| POST /api/v1/me/calendars/connections/c1001c36-d016-4271-9776-924b8b38c244/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 24 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 22 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/c1001c36-d016-4271-9776-924b8b38c244 | 204 | — | — | — | 50 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/lists/cmx9uaosi07t6igbsotxjh3ju/items/cmx9uapqc07t8igbsy0e5puzc | 204 | — | — | — | 42 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/lists/cmx9uaosi07t6igbsotxjh3ju | 204 | — | — | — | 52 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/notes/cmx9uaqo607taigbswojzgvvq | 204 | — | — | — | 55 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s/reminders/cmx9uarlp07tcigbsgzdipd1o | 204 | — | — | — | 48 | pass | pass |
| DELETE /api/v1/households/cmx9ualib07t4igbs99tayu6s | 204 | — | — | — | 40 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 87 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 76 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 71 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 78 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 79 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 74 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 80 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 81 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 137 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 134 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 139 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 19 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 27 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 53 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 51 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 2 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 51 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:15:32.107Z | false | 47 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/d0497e00-6f67-4357-88d9-7ea8548fe2f5 | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:15:33.925Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:15:33.925Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9ub7ad07u9igbsox2cqdvq/label | 200 | — | — | false | 42 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 31 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u9zgc07rtigbsyyrzgcro | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u9zgc07rtigbsyyrzgcro | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9u9zgc07rtigbsyyrzgcro | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-10fee522edb4c441efe2 | 200 | 1 | 2026-12-05T03:15:29.125Z | false | 29 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-10fee522edb4c441efe2 | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-10fee522edb4c441efe2 | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/users/cmx9ub3l10004igbkw710k8zq | 200 | — | 2026-12-05T03:15:29.125Z | false | 29 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ub3l10004igbkw710k8zq | 200 | — | 2026-12-05T03:15:29.125Z | false | 40 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 42 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 43 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 74 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 36 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 31 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 21 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:13:21.590Z | false | 37 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 41 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:15:36.961Z | false | 43 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 6 | 2026-12-05T03:15:36.994Z | false | 59 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 55 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 113 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9u9zgc07rtigbsyyrzgcro | 200 | 50 | 2026-12-05T03:15:37.235Z | false | 55 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9u9zgc07rtigbsyyrzgcro | 503 | — | — | — | 60 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9u9zgc07rtigbsyyrzgcro | 503 | — | — | — | 52 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 54 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 53 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 58 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 40 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:15:37.571Z | — | 51 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 3 | 2026-12-05T03:13:14.872Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:15:39.408Z | false | 34 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ubbin07wkigbsv4fmys1i | 200 | — | 2026-12-05T03:15:39.408Z | false | 59 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ubbin07wkigbsv4fmys1i/results | 200 | 0 | 2026-12-05T03:15:39.408Z | false | 64 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ubbin07wkigbsv4fmys1i/results | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments/cmx9ubbin07wkigbsv4fmys1i/results | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/experiments/cmx9ubbin07wkigbsv4fmys1i/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/experiments | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/experiments | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/experiments | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/experiments/cmx9ubbin07wkigbsv4fmys1i/events | 202 | — | — | false | 29 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:15:41.260Z | false | 33 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/releases?version=0.0.0-audit.probecca32fa0b730fa81 | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/releases?version=0.0.0-audit.probecca32fa0b730fa81 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/releases?version=0.0.0-audit.probecca32fa0b730fa81 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/releases/cmx9ubddp07wvigbsl0osnlbs/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/translations | 200 | 0 | — | false | 35 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/narration | 200 | — | — | false | 36 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/coverage | 404 | — | — | — | 31 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/story-summary | 404 | — | — | — | 33 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:13:21.590Z | false | 34 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 5 | 2026-12-05T03:13:22.029Z | false | 37 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:15:46.075Z | false | 29 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/analytics-settings | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/analytics-settings | 503 | — | — | — | 360 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/analytics-settings | 503 | — | — | — | 40 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/analytics/events | 202 | — | — | false | 22 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/feedback | 201 | — | 2026-12-05T03:15:47.296Z | false | 28 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/feature-flags | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/feature-flags | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/heartbeat | 200 | 0 | — | — | 26 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9u9zgc07rtigbsyyrzgcro&paired=true&online=true | 200 | 1 | 2026-12-05T03:15:47.907Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9u9zgc07rtigbsyyrzgcro&paired=true&online=true | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9u9zgc07rtigbsyyrzgcro&paired=true&online=true | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3 | 200 | — | 2026-12-05T03:15:47.907Z | false | 42 | pass | pass |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3 | 503 | — | — | — | 36 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3 | 503 | — | — | — | 44 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:15:48.519Z | false | 34 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9ubijq07xyigbskqqdngus | 200 | — | 2026-12-05T03:15:48.519Z | false | 33 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9uba3m07wbigbsla4kx5r3 | 200 | 1 | 2026-12-05T03:15:48.519Z | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9uba3m07wbigbsla4kx5r3 | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9uba3m07wbigbsla4kx5r3 | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9ubijq07xyigbskqqdngus | 204 | — | — | — | 36 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:15:50.335Z | false | 43 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:15:50.335Z | false | 46 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 68 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/broadcasts | 200 | 1 | 2026-12-05T03:15:50.335Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/broadcasts | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/broadcasts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9ubjy707ycigbsz8nte0e4 | 204 | — | — | — | 37 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ub3lc0005igbkjpkq81m3 | 200 | — | 2026-12-05T03:15:51.552Z | false | 42 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:15:51.552Z | false | 46 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 73 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9ub3lc0005igbkjpkq81m3 | 204 | — | — | — | 51 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:15:47.296Z | false | 48 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 85 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 86 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9ub3lr0007igbkzhix90as | 200 | — | 2026-12-05T03:15:29.151Z | false | 38 | pass | pass |
| GET /api/v1/me/devices/cmx9uba3m07wbigbsla4kx5r3/log-consents | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/me/devices/cmx9uba3m07wbigbsla4kx5r3/log-consents | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices/cmx9uba3m07wbigbsla4kx5r3/log-consents | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/devices/cmx9uba3m07wbigbsla4kx5r3/log-consents | 201 | — | 2026-12-05T03:15:53.356Z | false | 35 | pass | pass |
| POST /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 202 | — | 2026-12-05T03:15:53.976Z | false | 38 | pass | pass |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 200 | 1 | 2026-12-05T03:15:53.976Z | false | 30 | pass | pass |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 200 | 1 | 2026-12-05T03:15:53.976Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests/cmx9ubmrc07z8igbsg16ryno6/result | 200 | — | — | false | 25 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests/cmx9ubmrc07z8igbsg16ryno6 | 200 | 1 | 2026-12-05T03:15:53.976Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests/cmx9ubmrc07z8igbsg16ryno6 | 503 | — | — | — | 40 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmx9uba3m07wbigbsla4kx5r3/log-requests/cmx9ubmrc07z8igbsg16ryno6 | 503 | — | — | — | 40 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/devices/cmx9uba3m07wbigbsla4kx5r3/log-consents/cmx9ubma407z4igbsjtikgapi | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 34 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 52 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 65 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 62 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 68 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 100 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 104 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 37 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 62 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 402 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 381 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 407 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 16 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:16:05.531Z | — | 29 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:16:07.372Z | false | 45 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:16:07.402Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/images | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/images/584b1f5b-db56-4abc-b0e1-38aa4ba99e4d | 200 | — | 2026-12-05T03:16:07.963Z | false | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/584b1f5b-db56-4abc-b0e1-38aa4ba99e4d/url | 200 | — | 2026-12-05T03:16:07.963Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=584b1f5b-db56-4abc-b0e1-38aa4ba99e4d&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=584b1f5b-db56-4abc-b0e1-38aa4ba99e4d&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:16:07.963Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=584b1f5b-db56-4abc-b0e1-38aa4ba99e4d&token=[redacted]&w=64&fit=inside&format=webp | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/img/info?assetId=584b1f5b-db56-4abc-b0e1-38aa4ba99e4d&token=[redacted]&w=64&fit=inside&format=webp | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/images/584b1f5b-db56-4abc-b0e1-38aa4ba99e4d/url | 200 | — | 2026-12-05T03:16:07.963Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=584b1f5b-db56-4abc-b0e1-38aa4ba99e4d&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/images | 200 | 1 | 2026-12-05T03:16:09.199Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/images | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/images | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/images/584b1f5b-db56-4abc-b0e1-38aa4ba99e4d/url | 200 | — | 2026-12-05T03:16:07.963Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/584b1f5b-db56-4abc-b0e1-38aa4ba99e4d | 204 | — | — | — | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:16:10.977Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/status | 200 | — | 2026-12-05T03:16:05.531Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/status | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/status | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:16:05.531Z | false | 6 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/devices/cmx9ubvob07zpigbshumpt1u8 | 200 | — | 2026-12-05T03:16:05.531Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/display-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/display-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/display-settings | 200 | 11 | — | — | 53 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/feed | 200 | 87 | 2026-12-05T03:16:12.245Z | false | 721 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/feed | 503 | — | — | — | 664 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/feed | 503 | — | — | — | 205 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/events | 202 | — | — | — | 89 | pass | pass |
| POST /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/heartbeat | 200 | 0 | — | — | 20 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:16:14.442Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/actions | 201 | — | 2026-12-05T03:16:15.052Z | — | 46 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/actions | 200 | 1 | 2026-12-05T03:16:15.052Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/actions | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/actions | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/actions/cmx9uc30s07zzigbs4ojr29rt/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/update?version=7.0.0&channel=stable | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmx9ubvob07zpigbshumpt1u8/update?version=7.0.0&channel=stable | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 16 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 22 | pass | pass · Unchanged active state. |
| GET /api/v1/s/b7dqCsIjjI3V | 302 | — | — | — | 52 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 49 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 46 | pass | pass · Selected error-upstream state; native response. |
| DELETE /api/v1/me/devices/cmx9ubvob07zpigbshumpt1u8 | 204 | — | — | — | 44 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 336 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 325 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 360 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 500 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:14:23.399Z | false | 30 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 26 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:14:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:14:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 64 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 63 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 68 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 30 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:54:09.266Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 12 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 7 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 12 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 5 | pass | pass · Validated explicit JSON stream error before SSE headers. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
