# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-offline-device)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 44 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected offline-device state; native response. |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 139 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 133 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T00:27:52.336Z | false | 206 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 1 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T00:27:52.420Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 1 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 293 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:27:46.902Z | false | 12 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:27:46.902Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:27:46.902Z | false | 19 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:27:51.789Z | false | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:27:51.789Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:27:51.789Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T00:27:53.111Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T00:27:53.122Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-05T00:27:53.132Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:27:35.540Z | false | 9 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:27:35.540Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:27:35.540Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:27:35.540Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:27:35.540Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:27:35.540Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 15 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 31 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:27:53.434Z | false | 22 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T00:27:33.864Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:27:53.473Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:27:32.210Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:27:32.210Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:27:32.210Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:27:35.540Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:27:35.540Z | false | 17 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:27:35.540Z | false | 23 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:27:53.605Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:27:32.210Z | false | 28 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:27:32.210Z | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:27:32.210Z | false | 17 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:27:53.678Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 21 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T00:27:33.394Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:27:53.828Z | false | 27 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:27:53.881Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T00:27:44.568Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T00:27:33.360Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 94 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 103 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:27:54.225Z | false | 3 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 314 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 296 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:27:55.152Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:27:55.185Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 31 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:27:35.540Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:27:35.540Z | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:27:35.540Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:27:57.278Z | — | 10 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:27:57.278Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:27:57.278Z | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:27:57.278Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:27:57.436Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:27:57.436Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:27:57.436Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9obnng0001ig5w9b2tnpik | 200 | — | 2026-12-05T00:27:57.436Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9obnj10npzigpw2m76vy57 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:28:00.330Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9obput0nq1igpwi3cekhah | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9obput0nq1igpwi3cekhah | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:28:02.129Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 275 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 52 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 92 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:28:03.325Z | — | 12 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:28:03.325Z | — | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:28:03.325Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:27:32.210Z | false | 17 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:27:32.210Z | false | 18 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:27:32.210Z | false | 20 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:28:04.534Z | — | 17 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:28:04.534Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:28:04.534Z | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:28:04.534Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9obt4m0nq5igpw5axj2aff | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 16 | 2026-12-05T00:26:58.055Z | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 16 | 2026-12-05T00:26:58.055Z | — | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/jobs | 200 | 16 | 2026-12-05T00:26:58.055Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/status | 200 | 16 | 2026-12-05T00:26:58.055Z | false | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 16 | 2026-12-05T00:26:58.055Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/status | 200 | 16 | 2026-12-05T00:26:58.055Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:28:05.265Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 38 | pass | pass |
| GET /metrics | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:27:45.002Z | true | 66 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:27:45.002Z | true | 68 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:27:45.002Z | true | 80 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:28:05.572Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 18 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 10 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 11 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 12 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:27:44.454Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:27:44.454Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:27:44.454Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:27:43.924Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:27:43.924Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:27:43.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:27:43.000Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:27:43.000Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:27:43.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:27:43.000Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:27:43.000Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T00:27:43.924Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:27:43.924Z | false | 32 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:27:43.924Z | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T00:27:43.924Z | false | 54 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:27:45.019Z | false | 51 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:27:45.019Z | false | 44 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T00:27:45.019Z | false | 83 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:27:35.540Z | false | 15 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:27:35.540Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:27:35.540Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T00:27:44.568Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:27:44.568Z | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:27:44.568Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T00:27:44.568Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:15:00.000Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:27:44.568Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:27:44.568Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:27:44.568Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:27:43.924Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:27:43.924Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:27:43.924Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:27:43.924Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:27:43.924Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:27:43.924Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T00:27:44.120Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T00:27:44.132Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:27:45.125Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:20:00.000Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796430000/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:28:06.955Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:28:06.955Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:28:06.955Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:28:06.955Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:28:06.955Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9obuzu0nqvigpwro5kmzd1 | 200 | — | 2026-12-05T00:28:06.955Z | — | 14 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:28:08.231Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:28:08.231Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:28:08.231Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/notifications/cmx9obvza0003ig5w0ndkr9co/read | 200 | — | 2026-12-05T00:28:08.231Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:28:08.231Z | false | 25 | pass | pass · Replay strictly after Last-Event-ID 550 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=offline-device&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 21 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:28:10.003Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9obxcj0nqxigpwwume7ac1 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:28:11.209Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:28:12.444Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:28:12.457Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:28:12.471Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:28:12.483Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:28:12.497Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:28:12.513Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:28:12.534Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:28:13.040Z | false | 39 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:28:13.645Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d7fda905-14f9-47e5-9e53-3c2e39def92c | 200 | 0 | 2026-12-05T00:28:13.637Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/d7fda905-14f9-47e5-9e53-3c2e39def92c | 200 | 0 | 2026-12-05T00:28:13.637Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/shelly/d7fda905-14f9-47e5-9e53-3c2e39def92c | 200 | 0 | 2026-12-05T00:28:13.637Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/integrations/actions/b0b77759-b195-4696-aedb-de5782d2d0d9 | 200 | — | 2026-12-05T00:28:13.040Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/b0b77759-b195-4696-aedb-de5782d2d0d9 | 200 | — | 2026-12-05T00:28:13.040Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/integrations/actions/b0b77759-b195-4696-aedb-de5782d2d0d9 | 200 | — | 2026-12-05T00:28:13.040Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d7fda905-14f9-47e5-9e53-3c2e39def92c/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 11 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/home | 200 | — | 2026-12-05T00:28:13.637Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/home | 200 | — | 2026-12-05T00:28:13.637Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/home | 200 | 2 | 2026-12-05T00:28:13.637Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:28:19.095Z | false | 18 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9obya10nqyigpwvi43h0t6/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d7fda905-14f9-47e5-9e53-3c2e39def92c | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:28:22.128Z | false | 15 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:28:22.128Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:28:22.128Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:28:22.128Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx | 200 | 0 | 2026-12-05T00:28:22.128Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx | 200 | 0 | 2026-12-05T00:28:22.128Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx | 200 | 1 | 2026-12-05T00:28:22.128Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx | 200 | — | 2026-12-05T00:28:22.128Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/space | 200 | — | 2026-12-05T00:28:22.128Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/space | 200 | — | 2026-12-05T00:28:22.128Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/space | 200 | 0 | 2026-12-05T00:28:22.128Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/invites | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/invites | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/invites | 200 | 0 | 2026-12-05T00:28:22.795Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/invites | 202 | — | 2026-12-05T00:28:23.340Z | false | 13 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/members/missing | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/lists | 201 | — | 2026-12-05T00:28:26.380Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/lists/cmx9oc9zg0nr2igpwv6zpamu1 | 200 | — | 2026-12-05T00:28:26.380Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/lists/cmx9oc9zg0nr2igpwv6zpamu1/items | 201 | — | 2026-12-05T00:28:27.589Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/lists/cmx9oc9zg0nr2igpwv6zpamu1/items/cmx9ocax00nr4igpwrdqdt0u4 | 200 | — | 2026-12-05T00:28:27.589Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/notes | 201 | — | 2026-12-05T00:28:28.795Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/notes/cmx9ocbuj0nr6igpwo5ycu0ad | 200 | — | 2026-12-05T00:28:28.795Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/reminders | 201 | — | 2026-12-05T00:28:30.015Z | false | 43 | pass | pass |
| PATCH /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/reminders/cmx9occse0nr8igpw1rz3zag9 | 200 | — | 2026-12-05T00:28:30.015Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/notices/missing/read | 404 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:28:31.837Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/devices/cmx9oce700nr9igpw7rn9oc2j | 200 | — | 2026-12-05T00:28:22.128Z | false | 30 | pass | pass |
| GET /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/household | 200 | — | 2026-12-05T00:28:30.015Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/household | 200 | — | 2026-12-05T00:28:30.015Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/household | 200 | 1 | 2026-12-05T00:28:30.015Z | false | 17 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/agenda | 200 | 0 | — | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/agenda | 200 | 0 | 2026-12-05T00:28:33.762Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9oce700nr9igpw7rn9oc2j/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/devices/cmx9oce700nr9igpw7rn9oc2j | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:28:34.898Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:28:34.913Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:28:35.467Z | false | 28 | pass | pass |
| DELETE /api/v1/me/parcels/30838598-df0c-4459-ab92-ee63ffbbfa0d | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:28:36.102Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:28:36.127Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:28:36.679Z | false | 54 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 28 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/calendars/connections/b18573be-cb1a-4fa8-91ad-67ac99eb5387 | 200 | — | 2026-12-05T00:28:36.679Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/b18573be-cb1a-4fa8-91ad-67ac99eb5387/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 14 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/b18573be-cb1a-4fa8-91ad-67ac99eb5387 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/lists/cmx9oc9zg0nr2igpwv6zpamu1/items/cmx9ocax00nr4igpwrdqdt0u4 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/lists/cmx9oc9zg0nr2igpwv6zpamu1 | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/notes/cmx9ocbuj0nr6igpwo5ycu0ad | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx/reminders/cmx9occse0nr8igpw1rz3zag9 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9oc6pc0nr0igpw2ivguivx | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 68 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 63 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 71 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:28:44.203Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 64 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 68 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 64 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 65 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 65 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 66 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 117 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 135 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 125 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:28:45.220Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:28:45.234Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:28:45.299Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:28:36.672Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:28:45.324Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 16 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 21 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:28:46.543Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:28:46.571Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:28:47.103Z | false | 4 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:28:47.703Z | false | 3 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:28:48.287Z | false | 27 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:28:48.287Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:28:48.287Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/3980740b-d975-4bc1-8c2d-fd15fa782830 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:28:50.110Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:28:50.110Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:28:50.110Z | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:28:50.110Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9ocsam0ns5igpw0xxi9zab/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9oble90npxigpwsj8p0fi8 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9oble90npxigpwsj8p0fi8 | 200 | — | — | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9oble90npxigpwsj8p0fi8 | 200 | — | 2026-12-05T00:28:36.672Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-33c79e7c723a1e1cf37b | 200 | 1 | 2026-12-05T00:28:45.275Z | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-33c79e7c723a1e1cf37b | 200 | 1 | 2026-12-05T00:28:45.275Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-33c79e7c723a1e1cf37b | 200 | 1 | 2026-12-05T00:28:45.275Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/admin/users/cmx9ocokb0004ig5w0tqggfrk | 200 | — | 2026-12-05T00:28:45.275Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ocokb0004ig5w0tqggfrk | 200 | — | 2026-12-05T00:28:45.275Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 24 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 16 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:28:52.004Z | false | 23 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 35 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 17 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 17 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:26:58.055Z | false | 13 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:26:58.055Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:26:58.055Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:28:53.138Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-05T00:28:53.149Z | false | 20 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-05T00:28:53.149Z | false | 17 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-05T00:28:53.149Z | false | 24 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9oble90npxigpwsj8p0fi8 | 200 | 50 | 2026-12-05T00:28:53.212Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9oble90npxigpwsj8p0fi8 | 200 | 50 | 2026-12-05T00:28:53.224Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9oble90npxigpwsj8p0fi8 | 200 | 50 | 2026-12-05T00:28:53.236Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:28:53.272Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:28:53.732Z | — | 22 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 9 | 2026-12-05T00:26:51.382Z | false | 14 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 9 | 2026-12-05T00:26:51.382Z | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/experiments | 200 | 9 | 2026-12-05T00:26:51.382Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:28:55.563Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ocwi20nugigpwufwzfcol | 200 | — | 2026-12-05T00:28:55.563Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ocwi20nugigpwufwzfcol/results | 200 | 0 | 2026-12-05T00:28:55.563Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ocwi20nugigpwufwzfcol/results | 200 | 0 | 2026-12-05T00:28:55.563Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/experiments/cmx9ocwi20nugigpwufwzfcol/results | 200 | 0 | 2026-12-05T00:28:55.563Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:28:56.253Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/experiments/cmx9ocwi20nugigpwufwzfcol/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/experiments | 200 | 0 | — | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/experiments | 200 | 0 | 2026-12-05T00:28:56.806Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/experiments/cmx9ocwi20nugigpwufwzfcol/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:28:57.408Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/releases?version=0.0.0-audit.probed5e19960c495be07 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/releases?version=0.0.0-audit.probed5e19960c495be07 | 200 | 0 | — | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/releases?version=0.0.0-audit.probed5e19960c495be07 | 200 | 0 | 2026-12-05T00:28:58.039Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/releases/cmx9ocyda0nurigpw1a59754d/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/translations | 200 | 0 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T00:27:45.019Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T00:27:45.019Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/narration | 200 | — | — | false | 27 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/coverage | 404 | — | — | — | 20 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 12 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:29:01.624Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:26:58.055Z | false | 23 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:26:58.055Z | false | 9 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:26:58.055Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 17 | 2026-12-05T00:26:58.420Z | false | 24 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 17 | 2026-12-05T00:26:58.420Z | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 17 | 2026-12-05T00:26:58.420Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:29:02.229Z | false | 23 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/analytics-settings | 200 | — | — | false | 344 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/analytics-settings | 200 | — | 2026-12-05T00:28:45.859Z | false | 24 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/feedback | 201 | — | 2026-12-05T00:29:03.428Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/feature-flags | 200 | 49 | 2026-12-05T00:28:56.229Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/heartbeat | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9oble90npxigpwsj8p0fi8&paired=true&online=true | 200 | 1 | 2026-12-05T00:29:04.038Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9oble90npxigpwsj8p0fi8&paired=true&online=true | 200 | 1 | 2026-12-05T00:28:53.732Z | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9oble90npxigpwsj8p0fi8&paired=true&online=true | 200 | 1 | 2026-12-05T00:28:53.732Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau | 200 | — | 2026-12-05T00:29:04.038Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau | 200 | — | 2026-12-05T00:28:53.732Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau | 200 | — | 2026-12-05T00:28:53.732Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:29:04.666Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9od3ix0nvuigpwn0byakjl | 200 | — | 2026-12-05T00:29:04.666Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ocv370nu7igpw1acd9oau | 200 | 1 | 2026-12-05T00:29:04.666Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ocv370nu7igpw1acd9oau | 200 | 1 | 2026-12-05T00:29:04.666Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ocv370nu7igpw1acd9oau | 200 | 1 | 2026-12-05T00:29:04.666Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9od3ix0nvuigpwn0byakjl | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:29:06.474Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:29:06.474Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:29:06.474Z | false | 17 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:29:06.474Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/broadcasts | 200 | 1 | 2026-12-05T00:29:06.474Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/broadcasts | 200 | 1 | 2026-12-05T00:29:06.474Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/broadcasts | 200 | 1 | 2026-12-05T00:29:06.474Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9od4x50nw8igpw1fv66v69 | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ocokg0005ig5wlwzsei8n | 200 | — | 2026-12-05T00:29:07.694Z | false | 26 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:29:07.694Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:29:07.694Z | false | 22 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:29:07.694Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9ocokg0005ig5wlwzsei8n | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:29:03.428Z | false | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:29:03.428Z | false | 26 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:29:03.428Z | false | 21 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9ocokl0007ig5wor42o65z | 200 | — | 2026-12-05T00:28:45.286Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx9ocv370nu7igpw1acd9oau/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9ocv370nu7igpw1acd9oau/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/devices/cmx9ocv370nu7igpw1acd9oau/log-consents | 200 | 0 | 2026-12-05T00:29:08.924Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/me/devices/cmx9ocv370nu7igpw1acd9oau/log-consents | 201 | — | 2026-12-05T00:29:09.495Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 202 | — | 2026-12-05T00:29:10.115Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 10 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/log-requests | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9ocv370nu7igpw1acd9oau/log-requests/cmx9od7qb0nx4igpwosl03i0r/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests/cmx9od7qb0nx4igpwosl03i0r | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests/cmx9od7qb0nx4igpwosl03i0r | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices/cmx9ocv370nu7igpw1acd9oau/log-requests/cmx9od7qb0nx4igpwosl03i0r | 200 | 1 | 2026-12-05T00:29:10.115Z | false | 13 | pass | pass · Selected offline-device state; canonical response. |
| DELETE /api/v1/me/devices/cmx9ocv370nu7igpw1acd9oau/log-consents/cmx9od7920nx0igpwj7wjma61 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 28 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 28 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 112 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 15 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 11 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:29:11.657Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 18 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:29:11.715Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:29:11.737Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:29:11.756Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T00:27:43.924Z | false | 10 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:29:11.798Z | false | 5 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:29:11.820Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 30 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:29:18.630Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 350 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 348 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:29:20.264Z | false | 363 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 19 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 18 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:29:21.544Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/status | 200 | — | 2026-12-05T00:29:21.544Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/status | 200 | — | 2026-12-05T00:29:21.544Z | — | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/status | 200 | — | 2026-12-05T00:29:21.544Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:29:21.544Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:29:21.544Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:29:21.544Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| PATCH /api/v1/me/devices/cmx9odgjr0nxligpw2vxuk6xm | 200 | — | 2026-12-05T00:29:21.544Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/display-settings | 200 | 11 | 2026-12-05T00:29:22.748Z | false | 6 | pass | pass · Selected offline-device state; canonical response. |
| PUT /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/feed | 200 | 87 | 2026-12-05T00:29:23.995Z | false | 575 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/feed | 200 | 87 | 2026-12-05T00:29:23.995Z | false | 102 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/feed | 200 | 87 | 2026-12-05T00:29:23.995Z | false | 314 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/events | 202 | — | — | — | 44 | pass | pass |
| POST /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:29:25.712Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:29:21.544Z | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:29:21.544Z | false | 16 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/actions | 201 | — | 2026-12-05T00:29:26.316Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/actions | 200 | 1 | 2026-12-05T00:29:26.316Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/actions | 200 | 1 | 2026-12-05T00:29:26.316Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/actions | 200 | 1 | 2026-12-05T00:29:26.316Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/actions/cmx9odk8c0nxtigpw7eychjxb/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/devices/cmx9odgjr0nxligpw2vxuk6xm/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:29:26.959Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 13 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 14 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 16 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 11 | pass | pass · Unchanged active state. |
| GET /api/v1/s/-mSLoA8TMmpO | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass · Selected offline-device state; native response. |
| DELETE /api/v1/me/devices/cmx9odgjr0nxligpw2vxuk6xm | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 283 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 280 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 296 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 384 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:27:45.019Z | false | 19 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:27:45.019Z | false | 18 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:27:45.019Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 21 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 18 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-05T00:27:43.854Z | false | 22 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 18 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 18 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-05T00:27:43.854Z | false | 19 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:27:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:27:00.000Z | false | 4 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:27:00.000Z | false | 8 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:27:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:27:00.000Z | false | 7 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:27:00.000Z | false | 11 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 36 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 57 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 54 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T00:27:36.003Z | false | 60 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 25 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T00:27:35.621Z | false | 24 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T00:27:36.335Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 25 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T00:27:35.621Z | false | 25 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:07:35.540Z | false | 21 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:07:35.540Z | false | 13 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:07:35.540Z | false | 15 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T00:27:35.621Z | false | 7 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 8 | pass | pass · Selected offline-device state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 14 | pass | pass · Selected offline-device state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=offline-device&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 9 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 10 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=offline-device&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 9 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
