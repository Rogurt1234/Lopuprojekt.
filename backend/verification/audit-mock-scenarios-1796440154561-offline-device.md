# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-offline-device)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 53 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected offline-device state; native response. |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 365 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 163 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:50:24.742Z | false | 259 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 24 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:50:24.880Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 312 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:50:17.691Z | false | 14 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:50:17.691Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:50:17.691Z | false | 20 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:50:23.902Z | false | 13 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:50:23.902Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:50:23.902Z | false | 18 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 111 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 22 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 35 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:50:25.793Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:50:25.805Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:50:25.822Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:50:03.953Z | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:50:03.953Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:50:03.953Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:50:03.953Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:50:03.953Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:50:03.953Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 29 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 23 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 35 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 23 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 23 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 30 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:50:26.144Z | false | 23 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:50:02.194Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:50:26.185Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:50:00.136Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:50:00.136Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:50:00.136Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:50:03.953Z | false | 20 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:50:03.953Z | false | 18 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:50:03.953Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:50:26.326Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:50:26.356Z | false | 64 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:50:26.407Z | false | 44 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:50:26.467Z | false | 60 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:50:26.524Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:50:01.669Z | false | 28 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 30 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:50:26.694Z | false | 31 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:50:26.762Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:50:14.249Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:50:01.624Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 340 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 382 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 335 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:50:27.867Z | false | 3 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 423 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 324 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:50:28.818Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:50:29.094Z | false | 26 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:50:29.130Z | false | 24 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:50:29.157Z | false | 25 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:50:29.184Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:50:29.209Z | false | 24 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:50:29.221Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:50:29.237Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 19 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:50:29.284Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 39 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:50:03.953Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:50:03.953Z | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:50:03.953Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:50:31.528Z | — | 23 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:50:31.528Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:50:31.528Z | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:50:31.528Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:50:31.713Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:50:31.713Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:50:31.713Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9vk5y90001ig1kevcqs79y | 200 | — | 2026-12-05T03:50:31.713Z | — | 29 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vk5t30nsfigbsapyehpac | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:50:34.619Z | false | 20 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9vk85a0nshigbsmk7l4dop | 200 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vk85a0nshigbsmk7l4dop | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 8 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:50:36.414Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 335 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 67 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 137 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:50:37.664Z | — | 24 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:50:37.664Z | — | 16 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:50:37.664Z | false | 17 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:50:00.136Z | false | 30 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:50:00.136Z | false | 35 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:50:00.136Z | false | 35 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:50:38.866Z | — | 19 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:50:38.866Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:50:38.866Z | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:50:38.866Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9vkbgy0nsligbsrhlniqxo | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 16 | 2026-12-05T03:49:21.210Z | — | 18 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 16 | 2026-12-05T03:49:21.210Z | — | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/jobs | 200 | 16 | 2026-12-05T03:49:21.210Z | false | 27 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/status | 200 | 16 | 2026-12-05T03:49:21.210Z | false | 26 | pass | pass |
| GET /api/v1/admin/status | 200 | 16 | 2026-12-05T03:49:21.210Z | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/status | 200 | 16 | 2026-12-05T03:49:21.210Z | false | 26 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 22 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 23 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:50:39.709Z | false | 26 | pass | pass · Selected offline-device state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 52 | pass | pass |
| GET /metrics | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:50:14.799Z | true | 83 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:50:14.799Z | true | 83 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:50:14.799Z | true | 89 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 15 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:50:40.068Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 20 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 11 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 11 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 13 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 15 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 22 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 11 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:50:14.114Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:50:14.114Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:50:14.114Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:50:13.466Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:50:13.466Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:50:13.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:50:13.000Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:50:13.000Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:50:13.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:50:13.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:50:13.000Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:50:13.466Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:50:13.466Z | false | 40 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:50:13.466Z | false | 31 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:50:13.466Z | false | 63 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:50:14.841Z | false | 56 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:50:14.841Z | false | 62 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:50:14.841Z | false | 95 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:50:03.953Z | false | 27 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:50:03.953Z | false | 54 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:50:03.953Z | false | 22 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:50:14.249Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:50:14.249Z | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:50:14.249Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:50:14.249Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:50:14.249Z | false | 14 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:50:14.249Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:50:14.249Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:50:13.466Z | false | 9 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:50:13.466Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:50:13.466Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:50:13.466Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:50:13.466Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:50:13.466Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:50:13.709Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:50:13.724Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:50:15.066Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796442600/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:50:41.711Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:50:41.711Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:50:41.711Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:50:41.711Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:50:41.711Z | — | 21 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vkdnz0ntbigbsmlvaqqgw | 200 | — | 2026-12-05T03:50:41.711Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:50:42.968Z | false | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:50:42.968Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:50:42.968Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/notifications/cmx9vkemv0003ig1k8erkfwyu/read | 200 | — | 2026-12-05T03:50:42.968Z | — | 30 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:50:42.968Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 550 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=offline-device&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 17 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:50:44.740Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vkg030ntdigbs0p9h7jdu | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:50:45.969Z | — | 43 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:50:47.223Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:50:47.240Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:50:47.257Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:50:47.272Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:50:47.288Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:50:47.306Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:50:47.331Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:50:47.827Z | false | 104 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:50:48.413Z | false | 66 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5348f0f1-5a07-436e-9b1a-fc2036ab32ab | 200 | 0 | 2026-12-05T03:50:48.397Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/5348f0f1-5a07-436e-9b1a-fc2036ab32ab | 200 | 0 | 2026-12-05T03:50:48.397Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/shelly/5348f0f1-5a07-436e-9b1a-fc2036ab32ab | 200 | 0 | 2026-12-05T03:50:48.397Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/actions/c69ee2dc-64c6-461a-b724-e4173d19bf72 | 200 | — | 2026-12-05T03:50:47.827Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/c69ee2dc-64c6-461a-b724-e4173d19bf72 | 200 | — | 2026-12-05T03:50:47.827Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/actions/c69ee2dc-64c6-461a-b724-e4173d19bf72 | 200 | — | 2026-12-05T03:50:47.827Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 55 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5348f0f1-5a07-436e-9b1a-fc2036ab32ab/switch | 409 | — | — | — | 38 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 32 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/home | 200 | — | 2026-12-05T03:50:48.397Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/home | 200 | — | 2026-12-05T03:50:48.397Z | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/home | 200 | 2 | 2026-12-05T03:50:48.397Z | false | 20 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/home/actions | 409 | — | — | — | 47 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:50:53.821Z | false | 20 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vkgy90nteigbsjwh4b6ms/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5348f0f1-5a07-436e-9b1a-fc2036ab32ab | 204 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:50:56.858Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:50:56.858Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:50:56.858Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:50:56.858Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5 | 200 | 0 | 2026-12-05T03:50:56.858Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5 | 200 | 0 | 2026-12-05T03:50:56.858Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5 | 200 | 1 | 2026-12-05T03:50:56.858Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5 | 200 | — | 2026-12-05T03:50:56.858Z | false | 53 | pass | pass |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/space | 200 | — | 2026-12-05T03:50:56.858Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/space | 200 | — | 2026-12-05T03:50:56.858Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/space | 200 | 0 | 2026-12-05T03:50:56.858Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/invites | 200 | 0 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/invites | 200 | 0 | 2026-12-05T03:50:57.571Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/invites | 202 | — | 2026-12-05T03:50:58.085Z | false | 20 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/invites/missing | 204 | — | — | — | 20 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/lists | 201 | — | 2026-12-05T03:51:01.120Z | false | 57 | pass | pass |
| PATCH /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/lists/cmx9vksn40ntiigbs4wlww66a | 200 | — | 2026-12-05T03:51:01.120Z | false | 53 | pass | pass |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/lists/cmx9vksn40ntiigbs4wlww66a/items | 201 | — | 2026-12-05T03:51:02.332Z | false | 46 | pass | pass |
| PATCH /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/lists/cmx9vksn40ntiigbs4wlww66a/items/cmx9vktks0ntkigbsssw9xzi0 | 200 | — | 2026-12-05T03:51:02.332Z | false | 50 | pass | pass |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/notes | 201 | — | 2026-12-05T03:51:03.548Z | false | 56 | pass | pass |
| PATCH /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/notes/cmx9vkuij0ntmigbsoo76gsiz | 200 | — | 2026-12-05T03:51:03.548Z | false | 58 | pass | pass |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/reminders | 201 | — | 2026-12-05T03:51:04.759Z | false | 53 | pass | pass |
| PATCH /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/reminders/cmx9vkvg70ntoigbsoeokeewb | 200 | — | 2026-12-05T03:51:04.759Z | false | 85 | pass | pass |
| POST /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:51:06.568Z | — | 32 | pass | pass |
| PUT /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/devices/cmx9vkwug0ntpigbs49vlr82n | 200 | — | 2026-12-05T03:50:56.858Z | false | 71 | pass | pass |
| GET /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/household | 200 | — | 2026-12-05T03:51:04.759Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/household | 200 | — | 2026-12-05T03:51:04.759Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/household | 200 | 1 | 2026-12-05T03:51:04.759Z | false | 19 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/agenda | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/agenda | 200 | 0 | — | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/agenda | 200 | 0 | 2026-12-05T03:51:08.550Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vkwug0ntpigbs49vlr82n/household/actions | 200 | — | — | false | 55 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/devices/cmx9vkwug0ntpigbs49vlr82n | 204 | — | — | — | 53 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:51:09.674Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:51:09.694Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:51:10.213Z | false | 49 | pass | pass |
| DELETE /api/v1/me/parcels/9ac0186f-eebe-40d5-82d3-13d616d48be9 | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:51:10.866Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:51:10.896Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:51:11.432Z | false | 96 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 46 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/calendars/connections/b1d63071-2f71-4d7a-af54-a550d5d25fa7 | 200 | — | 2026-12-05T03:51:11.432Z | false | 42 | pass | pass |
| POST /api/v1/me/calendars/connections/b1d63071-2f71-4d7a-af54-a550d5d25fa7/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 18 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 24 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/b1d63071-2f71-4d7a-af54-a550d5d25fa7 | 204 | — | — | — | 57 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/lists/cmx9vksn40ntiigbs4wlww66a/items/cmx9vktks0ntkigbsssw9xzi0 | 204 | — | — | — | 44 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/lists/cmx9vksn40ntiigbs4wlww66a | 204 | — | — | — | 39 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/notes/cmx9vkuij0ntmigbsoo76gsiz | 204 | — | — | — | 51 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5/reminders/cmx9vkvg70ntoigbsoeokeewb | 204 | — | — | — | 49 | pass | pass |
| DELETE /api/v1/households/cmx9vkpcq0ntgigbsyut7w4m5 | 204 | — | — | — | 49 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 78 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 81 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 83 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:51:19.016Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 75 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 80 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 89 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 80 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 75 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 81 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 83 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 134 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 128 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 140 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 45 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:51:20.237Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:51:20.262Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:51:20.370Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:51:11.425Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:51:20.405Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 18 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 34 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 26 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:51:21.622Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:51:21.647Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:51:22.156Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 48 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:51:22.772Z | false | 3 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 63 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 28 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 22 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:51:23.335Z | false | 33 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:51:23.335Z | false | 23 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:51:23.335Z | false | 24 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/51227dd8-46ef-48f7-a1e2-0e112aab3819 | 204 | — | — | — | 30 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:51:25.154Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:51:25.154Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:51:25.154Z | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:51:25.154Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9vlb6p0nuligbsax95imji/label | 200 | — | — | false | 40 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 35 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 33 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 35 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vk3880ns5igbsuah498ui | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vk3880ns5igbsuah498ui | 200 | — | — | false | 33 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vk3880ns5igbsuah498ui | 200 | — | 2026-12-05T03:51:11.425Z | false | 31 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-58932c72640c56ad51c6 | 200 | 1 | 2026-12-05T03:51:20.325Z | false | 31 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-58932c72640c56ad51c6 | 200 | 1 | 2026-12-05T03:51:20.325Z | false | 31 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-58932c72640c56ad51c6 | 200 | 1 | 2026-12-05T03:51:20.325Z | false | 34 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/admin/users/cmx9vl7gl0004ig1kk2vrzq6p | 200 | — | 2026-12-05T03:51:20.325Z | false | 46 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vl7gl0004ig1kk2vrzq6p | 200 | — | 2026-12-05T03:51:20.325Z | false | 30 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 29 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:51:27.074Z | false | 43 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 51 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 20 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 30 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 22 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 27 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 16 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:49:21.210Z | false | 24 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:49:21.210Z | false | 23 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:49:21.210Z | false | 38 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:51:28.178Z | false | 38 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-05T03:51:28.208Z | false | 56 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-05T03:51:28.208Z | false | 50 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-05T03:51:28.208Z | false | 65 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vk3880ns5igbsuah498ui | 200 | 50 | 2026-12-05T03:51:28.381Z | false | 30 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vk3880ns5igbsuah498ui | 200 | 50 | 2026-12-05T03:51:28.412Z | false | 28 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vk3880ns5igbsuah498ui | 200 | 50 | 2026-12-05T03:51:28.441Z | false | 27 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 25 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:51:28.537Z | false | 31 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:51:28.770Z | — | 36 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 9 | 2026-12-05T03:49:14.519Z | false | 42 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 9 | 2026-12-05T03:49:14.519Z | false | 55 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/experiments | 200 | 9 | 2026-12-05T03:49:14.519Z | false | 55 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:51:30.604Z | false | 30 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vlfe40nwwigbsfh01ram8 | 200 | — | 2026-12-05T03:51:30.604Z | false | 43 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vlfe40nwwigbsfh01ram8/results | 200 | 0 | 2026-12-05T03:51:30.604Z | false | 47 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vlfe40nwwigbsfh01ram8/results | 200 | 0 | 2026-12-05T03:51:30.604Z | false | 26 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/experiments/cmx9vlfe40nwwigbsfh01ram8/results | 200 | 0 | 2026-12-05T03:51:30.604Z | false | 33 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 19 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:51:31.398Z | false | 21 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/experiments/cmx9vlfe40nwwigbsfh01ram8/events | 202 | — | — | false | 17 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/experiments | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/experiments | 200 | 0 | — | false | 17 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/experiments | 200 | 0 | 2026-12-05T03:51:31.853Z | false | 19 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/experiments/cmx9vlfe40nwwigbsfh01ram8/events | 202 | — | — | false | 21 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:51:32.445Z | false | 32 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/releases?version=0.0.0-audit.probe03d040d11e0e5238 | 200 | 0 | — | false | 27 | pass | pass |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/releases?version=0.0.0-audit.probe03d040d11e0e5238 | 200 | 0 | — | false | 18 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/releases?version=0.0.0-audit.probe03d040d11e0e5238 | 200 | 0 | 2026-12-05T03:51:33.078Z | false | 22 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/releases/cmx9vlh8u0nx7igbsiu75pw6n/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 10 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/translations | 200 | 0 | — | false | 38 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 19 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 16 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:50:14.841Z | false | 18 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:50:14.841Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/narration | 200 | — | — | false | 44 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 5 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/coverage | 404 | — | — | — | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/story-summary | 404 | — | — | — | 36 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 24 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:51:36.694Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:49:21.210Z | false | 44 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:49:21.210Z | false | 30 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:49:21.210Z | false | 31 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 17 | 2026-12-05T03:49:21.574Z | false | 49 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 17 | 2026-12-05T03:49:21.574Z | false | 31 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 17 | 2026-12-05T03:49:21.574Z | false | 32 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:51:37.279Z | false | 40 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/analytics-settings | 200 | — | — | false | 62 | pass | pass |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/analytics-settings | 200 | — | — | false | 375 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/analytics-settings | 200 | — | 2026-12-05T03:51:20.884Z | false | 50 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/analytics/events | 202 | — | — | false | 21 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/feedback | 201 | — | 2026-12-05T03:51:38.481Z | false | 22 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/feature-flags | 200 | 49 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/feature-flags | 200 | 49 | 2026-12-05T03:51:31.354Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/heartbeat | 200 | 0 | — | — | 20 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vk3880ns5igbsuah498ui&paired=true&online=true | 200 | 1 | 2026-12-05T03:51:39.080Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vk3880ns5igbsuah498ui&paired=true&online=true | 200 | 1 | 2026-12-05T03:51:28.770Z | false | 25 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9vk3880ns5igbsuah498ui&paired=true&online=true | 200 | 1 | 2026-12-05T03:51:28.770Z | false | 31 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011 | 200 | — | 2026-12-05T03:51:39.080Z | false | 32 | pass | pass |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011 | 200 | — | 2026-12-05T03:51:28.770Z | false | 36 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011 | 200 | — | 2026-12-05T03:51:28.770Z | false | 37 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:51:39.708Z | false | 36 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vlmf00nyaigbs41r1ioq8 | 200 | — | 2026-12-05T03:51:39.708Z | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vldz50nwnigbsixvtj011 | 200 | 1 | 2026-12-05T03:51:39.708Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vldz50nwnigbsixvtj011 | 200 | 1 | 2026-12-05T03:51:39.708Z | false | 25 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vldz50nwnigbsixvtj011 | 200 | 1 | 2026-12-05T03:51:39.708Z | false | 24 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9vlmf00nyaigbs41r1ioq8 | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:51:41.521Z | false | 28 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:51:41.521Z | false | 24 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:51:41.521Z | false | 54 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:51:41.521Z | false | 22 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/broadcasts | 200 | 1 | 2026-12-05T03:51:41.521Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/broadcasts | 200 | 1 | 2026-12-05T03:51:41.521Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/broadcasts | 200 | 1 | 2026-12-05T03:51:41.521Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9vlntc0nyoigbs8ofl7mus | 204 | — | — | — | 28 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vl7gw0005ig1kktyhyv14 | 200 | — | 2026-12-05T03:51:42.731Z | false | 38 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:51:42.731Z | false | 33 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:51:42.731Z | false | 53 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:51:42.731Z | false | 53 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9vl7gw0005ig1kktyhyv14 | 204 | — | — | — | 61 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:51:38.481Z | false | 65 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:51:38.481Z | false | 103 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:51:38.481Z | false | 49 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9vl7h70007ig1kpf7o5ybm | 200 | — | 2026-12-05T03:51:20.347Z | false | 29 | pass | pass |
| GET /api/v1/me/devices/cmx9vldz50nwnigbsixvtj011/log-consents | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/devices/cmx9vldz50nwnigbsixvtj011/log-consents | 200 | 0 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/devices/cmx9vldz50nwnigbsixvtj011/log-consents | 200 | 0 | 2026-12-05T03:51:43.982Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/devices/cmx9vldz50nwnigbsixvtj011/log-consents | 201 | — | 2026-12-05T03:51:44.539Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 202 | — | 2026-12-05T03:51:45.161Z | false | 41 | pass | pass |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 38 | pass | pass |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 39 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 34 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vldz50nwnigbsixvtj011/log-requests | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vldz50nwnigbsixvtj011/log-requests/cmx9vlqmh0nzkigbs5n5ejdnj/result | 200 | — | — | false | 25 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests/cmx9vlqmh0nzkigbs5n5ejdnj | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests/cmx9vlqmh0nzkigbs5n5ejdnj | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 36 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices/cmx9vldz50nwnigbsixvtj011/log-requests/cmx9vlqmh0nzkigbs5n5ejdnj | 200 | 1 | 2026-12-05T03:51:45.161Z | false | 30 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/devices/cmx9vldz50nwnigbsixvtj011/log-consents/cmx9vlq570nzgigbspm6j5rmn | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 34 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 31 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 128 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 17 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:51:46.837Z | false | 17 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 20 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:51:46.900Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:51:46.925Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:51:46.948Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:50:13.466Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:51:47.025Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:51:47.053Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 62 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 74 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 68 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 64 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 36 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 60 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 49 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:51:53.802Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 454 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 410 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:51:55.638Z | false | 406 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 19 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 21 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:51:56.911Z | — | 38 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:51:58.737Z | false | 29 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:51:58.755Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:51:58.762Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:51:58.772Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/images/25de9597-eefa-4745-a778-ac74b14d4159 | 200 | — | 2026-12-05T03:51:59.330Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/25de9597-eefa-4745-a778-ac74b14d4159/url | 200 | — | 2026-12-05T03:51:59.330Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=25de9597-eefa-4745-a778-ac74b14d4159&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=25de9597-eefa-4745-a778-ac74b14d4159&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:51:59.330Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=25de9597-eefa-4745-a778-ac74b14d4159&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:51:59.330Z | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/img/info?assetId=25de9597-eefa-4745-a778-ac74b14d4159&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:51:59.330Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/images/25de9597-eefa-4745-a778-ac74b14d4159/url | 200 | — | 2026-12-05T03:51:59.330Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=25de9597-eefa-4745-a778-ac74b14d4159&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/images | 200 | 1 | 2026-12-05T03:52:00.593Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/images | 200 | 1 | 2026-12-05T03:52:00.603Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/images | 200 | 1 | 2026-12-05T03:52:00.616Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/images/25de9597-eefa-4745-a778-ac74b14d4159/url | 200 | — | 2026-12-05T03:51:59.330Z | false | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/25de9597-eefa-4745-a778-ac74b14d4159 | 204 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:52:02.390Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/status | 200 | — | 2026-12-05T03:51:56.911Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/status | 200 | — | 2026-12-05T03:51:56.911Z | — | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/status | 200 | — | 2026-12-05T03:51:56.911Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:51:56.911Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:51:56.911Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:51:56.911Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/devices/cmx9vlzou0o01igbso6sqyeia | 200 | — | 2026-12-05T03:51:56.911Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/display-settings | 200 | 11 | 2026-12-05T03:51:58.121Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/display-settings | 200 | 11 | — | — | 70 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/feed | 200 | 87 | 2026-12-05T03:52:03.683Z | false | 841 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/feed | 200 | 87 | 2026-12-05T03:52:03.683Z | false | 94 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/feed | 200 | 87 | 2026-12-05T03:52:03.683Z | false | 322 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/events | 202 | — | — | — | 73 | pass | pass |
| POST /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:52:05.658Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:51:56.911Z | false | 27 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:51:56.911Z | false | 28 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/actions | 201 | — | 2026-12-05T03:52:06.262Z | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/actions | 200 | 1 | 2026-12-05T03:52:06.262Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/actions | 200 | 1 | 2026-12-05T03:52:06.262Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/actions | 200 | 1 | 2026-12-05T03:52:06.262Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/actions/cmx9vm6wl0o0bigbsy2ijflqp/ack | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9vlzou0o01igbso6sqyeia/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:52:06.896Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 17 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 16 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 18 | pass | pass · Unchanged active state. |
| GET /api/v1/s/dtTFqBy9EI82 | 302 | — | — | — | 30 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 51 | pass | pass · Selected offline-device state; native response. |
| DELETE /api/v1/me/devices/cmx9vlzou0o01igbso6sqyeia | 204 | — | — | — | 34 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 322 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 314 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 322 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 452 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:50:14.841Z | false | 24 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:50:14.841Z | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:50:14.841Z | false | 27 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 24 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 26 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 21 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 23 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:50:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:50:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:50:00.000Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:50:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:50:00.000Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:50:00.000Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 33 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 60 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 64 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 58 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:50:04.409Z | false | 66 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:50:04.034Z | false | 27 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:50:04.783Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 26 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:50:04.034Z | false | 28 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:30:03.953Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:30:03.953Z | false | 15 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:30:03.953Z | false | 17 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:50:04.034Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 13 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=offline-device&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 10 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=offline-device&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 10 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
