# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-error-not-configured)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 102 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 18 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /health/ready | 200 | — | — | — | 52 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 725 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 200 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 241 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 374 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:16:58.405Z | false | 17 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:16:52.131Z | false | 16 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:17:09.227Z | false | 140 | pass | pass |
| GET /api/v1/settings/schema | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/settings/schema | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 11 | pass | pass |
| GET /api/v1/i18n/et | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/i18n/et | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:16:36.041Z | false | 15 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:16:36.041Z | false | 14 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 29 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:16:27.784Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:16:36.041Z | false | 23 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:17:10.084Z | false | 81 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 59 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 74 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 35 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 310 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 298 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 297 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 436 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 508 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/auth/me | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:17:12.740Z | false | 93 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:17:12.911Z | false | 90 | pass | pass |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 100 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 168 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:17:13.277Z | false | 97 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| GET /api/v1/me/preferences | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/preferences | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 115 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 70 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:16:36.041Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 95 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:17:15.173Z | — | 143 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:17:15.173Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:17:15.487Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9uddnj0001igpwgd9zk4p7 | 200 | — | 2026-12-05T03:17:15.487Z | — | 255 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9uddes0ag5igbs8h10tk1d | 204 | — | — | — | 90 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9udfsl0ag7igbs68nm4bor | 200 | — | — | — | 237 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9udfsl0ag7igbs68nm4bor | 204 | — | — | — | 85 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 46 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 318 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 281 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 276 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 72 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:17:21.593Z | — | 44 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:16:27.784Z | false | 39 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 50 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 57 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 84 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:17:22.798Z | — | 152 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:17:22.798Z | — | 8 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9udjam0agbigbsrsnv8tw6 | 204 | — | — | — | 157 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 6 | 2026-12-05T03:15:46.121Z | — | 24 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 316 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 176 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/status | 200 | 6 | 2026-12-05T03:15:46.121Z | false | 31 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 34 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 172 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 97 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 64 | pass | pass |
| GET /metrics | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:16:55.106Z | true | 191 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 135 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 243 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 156 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 20 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 16 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 16 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 13 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 12 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 11 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:16:53.563Z | false | 9 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:16:52.357Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:16:52.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:16:52.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 23 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 40 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 44 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 22 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 37 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:16:52.357Z | false | 71 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 52 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 64 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:16:55.165Z | false | 120 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 89 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 125 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:16:36.041Z | false | 46 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 39 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 25 | pass | pass |
| GET /api/v1/transport/ferries | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:16:53.763Z | false | 19 | pass | pass |
| GET /api/v1/transport/roads | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/roads | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:15:00.000Z | false | 20 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:16:53.763Z | false | 23 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 9 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:16:52.357Z | false | 15 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:16:52.357Z | false | 12 | pass | pass |
| GET /api/v1/signals/predictions | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796440200/0/0/0.png | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:17:27.696Z | — | 27 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:17:27.696Z | false | 9 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:17:27.696Z | — | 22 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9udn2n0ah1igbst7d093aa | 200 | — | 2026-12-05T03:17:27.696Z | — | 20 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:17:29.025Z | false | 11 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/notifications/cmx9udo3l0003igpwqvnyuzzk/read | 200 | — | 2026-12-05T03:17:29.025Z | — | 40 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:17:29.025Z | false | 37 | pass | pass · Replay strictly after Last-Event-ID 211 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 19 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:17:30.714Z | — | 28 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9udpeh0ah3igbsrogfmsrw | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:17:31.921Z | — | 46 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:17:33.792Z | false | 84 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:17:34.425Z | false | 99 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/4dd24834-1972-425a-9758-eccf9af0e768 | 200 | 0 | 2026-12-05T03:17:34.398Z | false | 10 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/4dd24834-1972-425a-9758-eccf9af0e768 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/shelly/4dd24834-1972-425a-9758-eccf9af0e768 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/actions/31eaa7b0-d531-4116-b273-b78a02b4793a | 200 | — | 2026-12-05T03:17:33.792Z | false | 6 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/31eaa7b0-d531-4116-b273-b78a02b4793a | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/actions/31eaa7b0-d531-4116-b273-b78a02b4793a | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/4dd24834-1972-425a-9758-eccf9af0e768/switch | 409 | — | — | — | 48 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 36 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/home | 200 | — | 2026-12-05T03:17:34.398Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/home | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/home | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/home/actions | 409 | — | — | — | 47 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:17:39.822Z | false | 25 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/home-commands/claim | 200 | — | — | false | 28 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9udqc10ah4igbsduyjmdwr/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/4dd24834-1972-425a-9758-eccf9af0e768 | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:17:42.846Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:17:42.846Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz | 200 | 0 | 2026-12-05T03:17:42.846Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/households/cmx9udyri0ah6igbsagtazlhz | 200 | — | 2026-12-05T03:17:42.846Z | false | 45 | pass | pass |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz/space | 200 | — | 2026-12-05T03:17:42.846Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz/space | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz/space | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz/invites | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz/invites | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9udyri0ah6igbsagtazlhz/invites | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/invites | 202 | — | 2026-12-05T03:17:44.052Z | false | 28 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/lists | 201 | — | 2026-12-05T03:17:47.076Z | false | 82 | pass | pass |
| PATCH /api/v1/households/cmx9udyri0ah6igbsagtazlhz/lists/cmx9ue2100ah8igbsvv34u8cb | 200 | — | 2026-12-05T03:17:47.076Z | false | 89 | pass | pass |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/lists/cmx9ue2100ah8igbsvv34u8cb/items | 201 | — | 2026-12-05T03:17:48.282Z | false | 89 | pass | pass |
| PATCH /api/v1/households/cmx9udyri0ah6igbsagtazlhz/lists/cmx9ue2100ah8igbsvv34u8cb/items/cmx9ue2yi0ahaigbscqmuyw1v | 200 | — | 2026-12-05T03:17:48.282Z | false | 85 | pass | pass |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/notes | 201 | — | 2026-12-05T03:17:49.501Z | false | 79 | pass | pass |
| PATCH /api/v1/households/cmx9udyri0ah6igbsagtazlhz/notes/cmx9ue3wd0ahcigbsat2su4ns | 200 | — | 2026-12-05T03:17:49.501Z | false | 93 | pass | pass |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/reminders | 201 | — | 2026-12-05T03:17:50.727Z | false | 69 | pass | pass |
| PATCH /api/v1/households/cmx9udyri0ah6igbsagtazlhz/reminders/cmx9ue4ue0aheigbsxsaa9a6i | 200 | — | 2026-12-05T03:17:50.727Z | false | 69 | pass | pass |
| POST /api/v1/households/cmx9udyri0ah6igbsagtazlhz/notices/missing/read | 404 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 27 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 26 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:17:52.559Z | — | 52 | pass | pass |
| PUT /api/v1/households/cmx9udyri0ah6igbsagtazlhz/devices/cmx9ue69a0ahfigbss19x7uqm | 200 | — | 2026-12-05T03:17:42.846Z | false | 54 | pass | pass |
| GET /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/household | 200 | — | 2026-12-05T03:17:50.727Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/household | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/household | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/agenda | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/agenda | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/agenda | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9ue69a0ahfigbss19x7uqm/household/actions | 200 | — | — | false | 107 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/devices/cmx9ue69a0ahfigbss19x7uqm | 204 | — | — | — | 77 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:17:56.200Z | false | 70 | pass | pass |
| DELETE /api/v1/me/parcels/fbd5fbbd-2ec5-4b75-84a8-cc4db6b5afd4 | 204 | — | — | — | 53 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:17:57.412Z | false | 117 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/calendars/connections/912fcd12-26c1-489d-adb1-d84b423d9922 | 200 | — | 2026-12-05T03:17:57.412Z | false | 58 | pass | pass |
| POST /api/v1/me/calendars/connections/912fcd12-26c1-489d-adb1-d84b423d9922/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 26 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 34 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/912fcd12-26c1-489d-adb1-d84b423d9922 | 204 | — | — | — | 70 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/lists/cmx9ue2100ah8igbsvv34u8cb/items/cmx9ue2yi0ahaigbscqmuyw1v | 204 | — | — | — | 54 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/lists/cmx9ue2100ah8igbsvv34u8cb | 204 | — | — | — | 62 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/notes/cmx9ue3wd0ahcigbsat2su4ns | 204 | — | — | — | 62 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz/reminders/cmx9ue4ue0aheigbsxsaa9a6i | 204 | — | — | — | 40 | pass | pass |
| DELETE /api/v1/households/cmx9udyri0ah6igbsagtazlhz | 204 | — | — | — | 45 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 92 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 83 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 89 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 89 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 95 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 138 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 91 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 85 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 84 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 85 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 145 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 139 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 155 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 43 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 45 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 24 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 65 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 35 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 60 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 60 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 43 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 34 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:18:09.515Z | false | 46 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 34 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 35 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/69c0f173-fd1a-40b3-bb47-323af764d3ad | 204 | — | — | — | 41 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:18:11.321Z | false | 23 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:18:11.321Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9uekqh0aibigbskhfgioxo/label | 200 | — | — | false | 34 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 34 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9udav70afvigbszo6ec6zf | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9udav70afvigbszo6ec6zf | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9udav70afvigbszo6ec6zf | 503 | — | — | — | 34 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-0f2547ad7aa44eee095b | 200 | 1 | 2026-12-05T03:18:06.517Z | false | 33 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-0f2547ad7aa44eee095b | 503 | — | — | — | 30 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-0f2547ad7aa44eee095b | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/admin/users/cmx9ueh110004igpwqgefjn7t | 200 | — | 2026-12-05T03:18:06.517Z | false | 41 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ueh110004igpwqgefjn7t | 200 | — | 2026-12-05T03:18:06.517Z | false | 36 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 39 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 35 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 53 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 66 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 29 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 20 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:15:46.121Z | false | 28 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 44 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 49 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:18:14.361Z | false | 49 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 8 | 2026-12-05T03:18:14.397Z | false | 71 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 69 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 77 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9udav70afvigbszo6ec6zf | 200 | 50 | 2026-12-05T03:18:14.629Z | false | 48 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9udav70afvigbszo6ec6zf | 503 | — | — | — | 40 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9udav70afvigbszo6ec6zf | 503 | — | — | — | 42 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 44 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 31 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:18:14.947Z | — | 34 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 4 | 2026-12-05T03:15:39.408Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:18:16.781Z | false | 40 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ueoy50akmigbs7g2m4jrt | 200 | — | 2026-12-05T03:18:16.781Z | false | 34 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ueoy50akmigbs7g2m4jrt/results | 200 | 0 | 2026-12-05T03:18:16.781Z | false | 39 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ueoy50akmigbs7g2m4jrt/results | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/experiments/cmx9ueoy50akmigbs7g2m4jrt/results | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 29 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/experiments/cmx9ueoy50akmigbs7g2m4jrt/events | 202 | — | — | false | 22 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/experiments | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/experiments | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/experiments | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/experiments/cmx9ueoy50akmigbs7g2m4jrt/events | 202 | — | — | false | 20 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:18:18.659Z | false | 41 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/releases?version=0.0.0-audit.probef6cac41b31e8ab7b | 200 | 0 | — | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/releases?version=0.0.0-audit.probef6cac41b31e8ab7b | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/releases?version=0.0.0-audit.probef6cac41b31e8ab7b | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/releases/cmx9uequ60akxigbskwnv44kz/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/translations | 200 | 0 | — | false | 36 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/narration | 200 | — | — | false | 44 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 6 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/coverage | 404 | — | — | — | 30 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/story-summary | 404 | — | — | — | 33 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:15:46.121Z | false | 36 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 7 | 2026-12-05T03:15:46.496Z | false | 47 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 30 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:18:23.455Z | false | 37 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/analytics-settings | 200 | — | — | false | 56 | pass | pass |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/analytics-settings | 503 | — | — | — | 410 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/analytics-settings | 503 | — | — | — | 51 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/analytics/events | 202 | — | — | false | 19 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/feedback | 201 | — | 2026-12-05T03:18:24.666Z | false | 22 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/feature-flags | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/feature-flags | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9udav70afvigbszo6ec6zf&paired=true&online=true | 200 | 1 | 2026-12-05T03:18:25.269Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9udav70afvigbszo6ec6zf&paired=true&online=true | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9udav70afvigbszo6ec6zf&paired=true&online=true | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz | 200 | — | 2026-12-05T03:18:25.269Z | false | 30 | pass | pass |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:18:25.905Z | false | 40 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9uevzk0am0igbslixg4lrh | 200 | — | 2026-12-05T03:18:25.905Z | false | 33 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9uenj70akdigbs5g1mi6xz | 200 | 1 | 2026-12-05T03:18:25.905Z | false | 30 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9uenj70akdigbs5g1mi6xz | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9uenj70akdigbs5g1mi6xz | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9uevzk0am0igbslixg4lrh | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:18:27.734Z | false | 50 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:18:27.734Z | false | 27 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 62 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/broadcasts | 200 | 1 | 2026-12-05T03:18:27.734Z | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/broadcasts | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/broadcasts | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9uexee0ameigbsqy1m8mdg | 204 | — | — | — | 34 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ueh1h0005igpw5wivcn63 | 200 | — | 2026-12-05T03:18:28.935Z | false | 49 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:18:28.935Z | false | 54 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 85 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 127 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9ueh1h0005igpw5wivcn63 | 204 | — | — | — | 64 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:18:24.666Z | false | 95 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 155 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 134 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9ueh1u0007igpwnxig7gsb | 200 | — | 2026-12-05T03:18:06.546Z | false | 69 | pass | pass |
| GET /api/v1/me/devices/cmx9uenj70akdigbs5g1mi6xz/log-consents | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/me/devices/cmx9uenj70akdigbs5g1mi6xz/log-consents | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/devices/cmx9uenj70akdigbs5g1mi6xz/log-consents | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/devices/cmx9uenj70akdigbs5g1mi6xz/log-consents | 201 | — | 2026-12-05T03:18:30.743Z | false | 26 | pass | pass |
| POST /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 202 | — | 2026-12-05T03:18:31.367Z | false | 52 | pass | pass |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 200 | 1 | 2026-12-05T03:18:31.367Z | false | 31 | pass | pass |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 200 | 1 | 2026-12-05T03:18:31.367Z | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests/cmx9uf07b0anaigbsajkcobz7/result | 200 | — | — | false | 26 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests/cmx9uf07b0anaigbsajkcobz7 | 200 | 1 | 2026-12-05T03:18:31.367Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests/cmx9uf07b0anaigbsajkcobz7 | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9uenj70akdigbs5g1mi6xz/log-requests/cmx9uf07b0anaigbsajkcobz7 | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/devices/cmx9uenj70akdigbs5g1mi6xz/log-consents/cmx9uezpz0an6igbsicbsl7pd | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 45 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 62 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 20 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 85 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 140 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 111 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 72 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 84 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 216 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 139 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 76 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 35 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 93 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 125 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 477 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 442 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 397 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 39 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 34 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 29 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 30 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:18:43.067Z | — | 51 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:18:44.937Z | false | 80 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:18:44.960Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/images | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/images/94a14fbf-4155-4289-a2e6-36ad221417e8 | 200 | — | 2026-12-05T03:18:45.487Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/94a14fbf-4155-4289-a2e6-36ad221417e8/url | 200 | — | 2026-12-05T03:18:45.487Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=94a14fbf-4155-4289-a2e6-36ad221417e8&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=94a14fbf-4155-4289-a2e6-36ad221417e8&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:18:45.487Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=94a14fbf-4155-4289-a2e6-36ad221417e8&token=[redacted]&w=64&fit=inside&format=webp | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/img/info?assetId=94a14fbf-4155-4289-a2e6-36ad221417e8&token=[redacted]&w=64&fit=inside&format=webp | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/images/94a14fbf-4155-4289-a2e6-36ad221417e8/url | 200 | — | 2026-12-05T03:18:45.487Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=94a14fbf-4155-4289-a2e6-36ad221417e8&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/images | 200 | 1 | 2026-12-05T03:18:46.745Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/images | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/images | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uf98a0anrigbsddu6slid/images/94a14fbf-4155-4289-a2e6-36ad221417e8/url | 200 | — | 2026-12-05T03:18:45.487Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/94a14fbf-4155-4289-a2e6-36ad221417e8 | 204 | — | — | — | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:18:48.522Z | false | 26 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/status | 200 | — | 2026-12-05T03:18:43.067Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/status | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/status | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:18:43.067Z | false | 8 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/devices/cmx9uf98a0anrigbsddu6slid | 200 | — | 2026-12-05T03:18:43.067Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/display-settings | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/display-settings | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/devices/cmx9uf98a0anrigbsddu6slid/display-settings | 200 | 11 | — | — | 57 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/feed | 200 | 87 | 2026-12-05T03:18:49.800Z | false | 957 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/feed | 503 | — | — | — | 838 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/feed | 503 | — | — | — | 278 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uf98a0anrigbsddu6slid/events | 202 | — | — | — | 151 | pass | pass |
| POST /api/v1/devices/cmx9uf98a0anrigbsddu6slid/heartbeat | 200 | 0 | — | — | 20 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:18:52.478Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uf98a0anrigbsddu6slid/actions | 201 | — | 2026-12-05T03:18:53.085Z | — | 29 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/actions | 200 | 1 | 2026-12-05T03:18:53.085Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/actions | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/actions | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9uf98a0anrigbsddu6slid/actions/cmx9ufgyl0ao1igbs9wra0kht/ack | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/update?version=7.0.0&channel=stable | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9uf98a0anrigbsddu6slid/update?version=7.0.0&channel=stable | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 17 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 35 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 17 | pass | pass · Unchanged active state. |
| GET /api/v1/s/AqilCzgOKq7c | 302 | — | — | — | 38 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 60 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 57 | pass | pass · Selected error-not-configured state; native response. |
| DELETE /api/v1/me/devices/cmx9uf98a0anrigbsddu6slid | 204 | — | — | — | 45 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 335 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 349 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 395 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 607 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:16:55.165Z | false | 33 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 36 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 503 | — | — | — | 30 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 30 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:16:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:16:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 72 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 72 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 86 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 31 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 33 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 32 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 33 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 36 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:56:36.041Z | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 15 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 9 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 14 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 6 | pass | pass · Validated explicit JSON stream error before SSE headers. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
