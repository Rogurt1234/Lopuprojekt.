# Isolated mock backend endpoint audit (mock-scenarios-1796425907630-empty)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 58 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 19 | pass | pass |
| GET /api/v1/health | 200 | 12 | — | — | 9 | pass | pass · Selected empty state; native response. |
| GET /health/ready | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 503 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 152 | pass | pass · Selected empty state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:12:15.340Z | false | 308 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:12:15.509Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 319 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:12:08.441Z | false | 12 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-04T23:12:08.441Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/demo/catalog | 200 | 0 | 2026-12-04T23:12:08.441Z | false | 24 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:12:03.979Z | false | 19 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-04T23:12:03.979Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 0 | 2026-12-04T23:12:03.979Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:12:16.241Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:12:16.258Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:12:16.271Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:11:54.149Z | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?limit=20 | 200 | 0 | 2026-12-04T23:11:50.565Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:11:54.149Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 0 | 2026-12-04T23:11:50.565Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 28 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 0 | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=today | 200 | 0 | 2026-12-04T23:11:51.873Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 23 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | — | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 0 | 2026-12-04T23:11:51.911Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-04T23:12:16.580Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 8 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 0 | 2026-12-04T23:11:52.447Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-04T23:12:16.622Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:11:50.529Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:11:50.529Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:11:50.529Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency | 200 | 0 | 2026-12-05 | false | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:11:54.149Z | false | 21 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:11:54.149Z | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:11:54.149Z | false | 27 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-04T23:12:16.772Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:11:50.529Z | false | 34 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 0 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 0 | 2026-12-04T23:12:16.837Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-04T23:12:16.861Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:11:51.873Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-04T23:12:17.026Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T23:12:17.087Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 0 | 2026-12-04T23:12:05.082Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | 2026-12-04T23:11:51.834Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 103 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 98 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 100 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 1 | pass | pass · Selected empty state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-04T23:12:17.434Z | false | 3 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 342 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 291 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-04T23:12:18.351Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-04T23:12:18.388Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 29 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:11:54.149Z | — | 8 | pass | pass |
| GET /api/v1/me/saved | 200 | 0 | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/saved | 200 | 0 | 2026-12-04T23:12:19.299Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:12:20.476Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:12:20.476Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:12:20.476Z | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:12:20.476Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:12:20.636Z | false | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-04T23:12:20.784Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9lmf180001ig2si7m7k1q2 | 200 | — | 2026-12-04T23:12:20.636Z | — | 24 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9lmews02frig98bepqtxr7 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/portfolio | 200 | 0 | 2026-12-04T23:12:23.556Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9lmh9502ftig984hr6y2jm | 200 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9lmh9502ftig984hr6y2jm | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 0 | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/stops | 200 | 0 | 2026-12-04T23:12:25.359Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 229 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 34 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 113 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:12:26.543Z | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 0 | — | — | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/history | 200 | 0 | 2026-12-04T23:12:26.576Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:11:50.529Z | false | 15 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 0 | — | false | 17 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/recommendations | 200 | 0 | 2026-12-04T23:12:26.627Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:12:27.763Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:12:27.763Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:12:27.763Z | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:12:27.763Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9lmkj602fxig98f9qebaz0 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/jobs | 200 | 0 | 2026-12-04T23:12:28.409Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/status | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/status | 200 | 0 | 2026-12-04T23:12:28.446Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 0 | 2026-12-04T23:12:28.481Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:12:06.334Z | true | 80 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 0 | — | true | 65 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feeds | 200 | 0 | 2026-12-04T23:12:28.726Z | true | 62 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/layers | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers | 200 | 0 | 2026-12-04T23:12:28.749Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/natural | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 38 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/disasters | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/wildfires | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/news-events | 200 | 0 | 2026-12-04T23:12:06.502Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 8 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/conflict | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 7 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:12:04.891Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/ships | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/cables | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/energy | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/energy | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:12:04.262Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:12:04.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 0 | 2026-12-04T23:12:04.559Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:12:04.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:12:04.000Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:12:04.000Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/incidents | 200 | 0 | 2026-12-04T23:12:29.208Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/baltic/ships | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 40 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 24 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T23:12:04.262Z | false | 89 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:12:06.334Z | false | 40 | pass | pass |
| GET /api/v1/countries/EE | 200 | 0 | 2026-12-04T23:12:04.262Z | false | 49 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-04T23:12:04.262Z | false | 83 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:11:54.149Z | false | 16 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-04T23:11:54.149Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 0 | 2026-12-04T23:11:54.149Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:12:05.082Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:12:05.082Z | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:12:05.082Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:12:05.082Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T23:12:05.173Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:12:05.082Z | false | 13 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:12:05.082Z | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:12:05.082Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:12:04.262Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/commodities | 200 | 0 | 2026-12-04T23:12:04.520Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:12:04.262Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:12:04.262Z | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:12:04.262Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:12:04.489Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:12:04.506Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:11:54.149Z | false | 16 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:12:06.502Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796425800/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:12:30.131Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:12:30.131Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/alert-rules | 200 | 0 | 2026-12-04T23:12:30.153Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:12:30.131Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9lmmcy02gnig98e7mver5u | 200 | — | 2026-12-04T23:12:30.131Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:12:31.391Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/notifications | 200 | 0 | 2026-12-04T23:12:31.426Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/notifications/cmx9lmnbz0003ig2sv5a32bqc/read | 200 | — | 2026-12-04T23:12:31.391Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:12:31.391Z | false | 30 | pass | pass · Replay strictly after Last-Event-ID 8 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 19 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:12:33.161Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9lmop402gpig98r0ze9okc | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:12:34.380Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-04T23:12:35.621Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:12:35.637Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-04T23:12:35.655Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-04T23:12:35.672Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-04T23:12:35.689Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-04T23:12:35.709Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-04T23:12:35.738Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:12:36.213Z | false | 46 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:12:36.802Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/3baff9a7-b2d1-44e9-8065-f787ae0481b6 | 200 | 0 | 2026-12-04T23:12:36.794Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/3baff9a7-b2d1-44e9-8065-f787ae0481b6 | 200 | 0 | 2026-12-04T23:12:36.794Z | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/shelly/3baff9a7-b2d1-44e9-8065-f787ae0481b6 | 200 | 0 | 2026-12-04T23:12:36.794Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/integrations/actions/7f7bc94f-2c93-466b-ac32-26875ef5b970 | 200 | — | 2026-12-04T23:12:36.213Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/7f7bc94f-2c93-466b-ac32-26875ef5b970 | 200 | — | 2026-12-04T23:12:36.213Z | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/integrations/actions/7f7bc94f-2c93-466b-ac32-26875ef5b970 | 200 | — | 2026-12-04T23:12:36.213Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/3baff9a7-b2d1-44e9-8065-f787ae0481b6/switch | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9lmpn002gqig9844ydua7e/home | 200 | — | 2026-12-04T23:12:36.794Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lmpn002gqig9844ydua7e/home | 200 | — | 2026-12-04T23:12:36.794Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lmpn002gqig9844ydua7e/home | 200 | 2 | 2026-12-04T23:12:36.794Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lmpn002gqig9844ydua7e/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9lmpn002gqig9844ydua7e/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:12:42.238Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9lmpn002gqig9844ydua7e/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9lmpn002gqig9844ydua7e/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/3baff9a7-b2d1-44e9-8065-f787ae0481b6 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:12:45.272Z | false | 21 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:12:45.272Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/households | 200 | 0 | 2026-12-04T23:12:45.295Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx | 200 | 0 | 2026-12-04T23:12:45.272Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx | 200 | 0 | 2026-12-04T23:12:45.272Z | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx | 200 | 1 | 2026-12-04T23:12:45.272Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/households/cmx9lmy1j02gsig98z7ob65jx | 200 | — | 2026-12-04T23:12:45.272Z | false | 34 | pass | pass |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/space | 200 | — | 2026-12-04T23:12:45.272Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/space | 200 | — | 2026-12-04T23:12:45.272Z | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/space | 200 | 0 | 2026-12-04T23:12:45.272Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/invites | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/invites | 200 | 0 | 2026-12-04T23:12:45.942Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/invites | 202 | — | 2026-12-04T23:12:46.472Z | false | 18 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/lists | 201 | — | 2026-12-04T23:12:49.516Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/lists/cmx9ln1bf02guig983d18irt5 | 200 | — | 2026-12-04T23:12:49.516Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/lists/cmx9ln1bf02guig983d18irt5/items | 201 | — | 2026-12-04T23:12:50.722Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/lists/cmx9ln1bf02guig983d18irt5/items/cmx9ln28y02gwig9893bmck3x | 200 | — | 2026-12-04T23:12:50.722Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/notes | 201 | — | 2026-12-04T23:12:51.941Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/notes/cmx9ln36t02gyig98laa4sq32 | 200 | — | 2026-12-04T23:12:51.941Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/reminders | 201 | — | 2026-12-04T23:12:53.155Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/reminders/cmx9ln44i02h0ig98oi3ucuws | 200 | — | 2026-12-04T23:12:53.155Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:12:54.962Z | — | 23 | pass | pass |
| PUT /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/devices/cmx9ln5ip02h1ig98on2csmxv | 200 | — | 2026-12-04T23:12:45.272Z | false | 40 | pass | pass |
| GET /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/household | 200 | — | 2026-12-04T23:12:53.155Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/household | 200 | — | 2026-12-04T23:12:53.155Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/household | 200 | 1 | 2026-12-04T23:12:53.155Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/agenda | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/agenda | 200 | 0 | 2026-12-04T23:12:56.895Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9ln5ip02h1ig98on2csmxv/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/devices/cmx9ln5ip02h1ig98on2csmxv | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-04T23:12:58.037Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-04T23:12:58.053Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:12:58.604Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/42efe854-1402-4daf-8512-e50c03faa072 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-04T23:12:59.242Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-04T23:12:59.271Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:12:59.821Z | false | 75 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 35 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-04T23:12:59.897Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/calendars/connections/fa7a475a-e8fe-41de-b809-defc583e658e | 200 | — | 2026-12-04T23:12:59.821Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/fa7a475a-e8fe-41de-b809-defc583e658e/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/fa7a475a-e8fe-41de-b809-defc583e658e | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/lists/cmx9ln1bf02guig983d18irt5/items/cmx9ln28y02gwig9893bmck3x | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/lists/cmx9ln1bf02guig983d18irt5 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/notes/cmx9ln36t02gyig98laa4sq32 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx/reminders/cmx9ln44i02h0ig98oi3ucuws | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lmy1j02gsig98z7ob65jx | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 86 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | — | false | 89 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-04T23:12:05.036Z | false | 92 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-04T23:13:07.417Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 73 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 79 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | 2026-12-04T23:12:05.036Z | false | 77 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 71 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | 2026-12-04T23:12:05.036Z | false | 76 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 75 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | 2026-12-04T23:12:05.036Z | false | 76 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 135 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 127 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-04T23:12:05.036Z | false | 156 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 31 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-04T23:13:08.594Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-04T23:13:08.613Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-04T23:13:08.679Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-04T23:12:59.810Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-04T23:13:08.720Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/analytics | 200 | 0 | 2026-12-04T23:13:09.856Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-04T23:13:09.923Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-04T23:13:09.950Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-04T23:13:10.471Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-04T23:13:11.083Z | false | 3 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | 2026-12-04T23:13:12.255Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:13:11.646Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 0 | 2026-12-04T23:13:12.304Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/6b3ea9a7-93b1-41ea-9ccc-71fde1b8e41d | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:13:13.464Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:13:13.464Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/feedback | 200 | 0 | 2026-12-04T23:13:13.486Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9lnjso02hxig98iasmfiqh/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 18 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lmcsl02fpig98qxexg9o4 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lmcsl02fpig98qxexg9o4 | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lmcsl02fpig98qxexg9o4 | 200 | — | 2026-12-04T23:12:59.810Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-5ec1116c57154063522b | 200 | 1 | 2026-12-04T23:13:08.656Z | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-5ec1116c57154063522b | 200 | 1 | 2026-12-04T23:13:08.656Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-5ec1116c57154063522b | 200 | 1 | 2026-12-04T23:13:08.656Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/users/cmx9lng340004ig2sl1hijm34 | 200 | — | 2026-12-04T23:13:08.656Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx9lng340004ig2sl1hijm34 | 200 | — | 2026-12-04T23:13:08.656Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-04T23:13:15.339Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 40 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:12:05.396Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 15 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 16 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 0 | 2026-12-04T23:13:15.925Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:13:16.486Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-04T23:13:16.500Z | false | 24 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 0 | — | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/job-requests | 200 | 0 | 2026-12-04T23:13:16.560Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lmcsl02fpig98qxexg9o4 | 200 | 50 | 2026-12-04T23:13:16.568Z | false | 16 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9lmcsl02fpig98qxexg9o4 | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lmcsl02fpig98qxexg9o4 | 200 | 0 | 2026-12-04T23:13:16.601Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-04T23:13:16.636Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:13:17.081Z | — | 23 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:12:06.284Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:12:06.284Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-04T23:12:06.284Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:13:18.912Z | false | 25 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9lno0002k8ig98pyg3ptru | 200 | — | 2026-12-04T23:13:18.912Z | false | 26 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lno0002k8ig98pyg3ptru/results | 200 | 0 | 2026-12-04T23:13:18.912Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lno0002k8ig98pyg3ptru/results | 200 | 0 | 2026-12-04T23:13:18.912Z | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/experiments/cmx9lno0002k8ig98pyg3ptru/results | 200 | 0 | 2026-12-04T23:13:18.912Z | false | 15 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-04T23:13:19.611Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/experiments/cmx9lno0002k8ig98pyg3ptru/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/experiments | 200 | 0 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/experiments | 200 | 0 | 2026-12-04T23:13:20.145Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/experiments/cmx9lno0002k8ig98pyg3ptru/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | 2026-12-04T23:13:20.741Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:13:20.767Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/releases?version=0.0.0-audit.probe441e48bedc73a8e6 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/releases?version=0.0.0-audit.probe441e48bedc73a8e6 | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/releases?version=0.0.0-audit.probe441e48bedc73a8e6 | 200 | 0 | 2026-12-04T23:13:21.395Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/releases/cmx9lnpvf02kjig98zgfolzf1/seen | 404 | — | — | — | 16 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/translations | 200 | 0 | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 16 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:12:06.334Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:12:06.334Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/narration | 200 | — | — | false | 35 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/coverage | 404 | — | — | — | 27 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/story-summary | 404 | — | — | — | 20 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 15 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:13:24.997Z | false | 12 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 25 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 11 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:13:25.045Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | 2026-12-04T23:13:25.098Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:13:25.590Z | false | 24 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/analytics-settings | 200 | — | — | false | 322 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/analytics-settings | 200 | — | 2026-12-04T23:13:09.236Z | false | 30 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/feedback | 201 | — | 2026-12-04T23:13:26.786Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/feature-flags | 200 | 49 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/feature-flags | 200 | 49 | 2026-12-04T23:13:19.583Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lmcsl02fpig98qxexg9o4&paired=true&online=true | 200 | 1 | 2026-12-04T23:13:27.396Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lmcsl02fpig98qxexg9o4&paired=true&online=true | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9lmcsl02fpig98qxexg9o4&paired=true&online=true | 200 | 0 | 2026-12-04T23:13:27.445Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az | 200 | — | 2026-12-04T23:13:27.396Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az | 200 | — | 2026-12-04T23:13:27.396Z | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az | 200 | — | 2026-12-04T23:13:27.396Z | false | 26 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:13:28.001Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9lnv0h02lmig98ipm1isc9 | 200 | — | 2026-12-04T23:13:28.001Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lnml502jzig98fqsk32az | 200 | 1 | 2026-12-04T23:13:28.001Z | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lnml502jzig98fqsk32az | 200 | 1 | 2026-12-04T23:13:28.001Z | false | 15 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lnml502jzig98fqsk32az | 200 | 1 | 2026-12-04T23:13:28.001Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9lnv0h02lmig98ipm1isc9 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:13:29.818Z | false | 29 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:13:29.818Z | false | 16 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 0 | — | false | 23 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 0 | 2026-12-04T23:13:29.884Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/broadcasts | 200 | 1 | 2026-12-04T23:13:29.818Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/broadcasts | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/broadcasts | 200 | 0 | 2026-12-04T23:13:29.923Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9lnwey02m0ig980o85emty | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9lng390005ig2s1fo02ouk | 200 | — | 2026-12-04T23:13:31.032Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:13:31.032Z | false | 20 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 0 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 0 | 2026-12-04T23:13:31.101Z | false | 21 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9lng390005ig2s1fo02ouk | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:13:26.786Z | false | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 0 | — | false | 20 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/feedback | 200 | 0 | 2026-12-04T23:13:31.694Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9lng3d0007ig2sgw9je47g | 200 | — | 2026-12-04T23:13:08.666Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx9lnml502jzig98fqsk32az/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/devices/cmx9lnml502jzig98fqsk32az/log-consents | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices/cmx9lnml502jzig98fqsk32az/log-consents | 200 | 0 | 2026-12-04T23:13:32.267Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/me/devices/cmx9lnml502jzig98fqsk32az/log-consents | 201 | — | 2026-12-04T23:13:32.835Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests | 202 | — | 2026-12-04T23:13:33.457Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests | 200 | 1 | 2026-12-04T23:13:33.457Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests | 200 | 0 | 2026-12-04T23:13:33.507Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/log-requests | 200 | 1 | 2026-12-04T23:13:33.457Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/log-requests | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lnml502jzig98fqsk32az/log-requests | 200 | 0 | 2026-12-04T23:13:33.535Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lnml502jzig98fqsk32az/log-requests/cmx9lnz8102mwig98iwyda0yo/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests/cmx9lnz8102mwig98iwyda0yo | 200 | 1 | 2026-12-04T23:13:33.457Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests/cmx9lnz8102mwig98iwyda0yo | 200 | 0 | 2026-12-04T23:13:33.457Z | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices/cmx9lnml502jzig98fqsk32az/log-requests/cmx9lnz8102mwig98iwyda0yo | 200 | 0 | 2026-12-04T23:13:33.457Z | false | 18 | pass | pass · Selected empty state; canonical response. |
| DELETE /api/v1/me/devices/cmx9lnml502jzig98fqsk32az/log-consents/cmx9lnyqq02msig98alnovo87 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 26 | pass | pass |
| GET /api/v1/catalog/features | 200 | 0 | — | false | 22 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/features | 200 | 0 | 2026-12-04T23:13:34.852Z | false | 147 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-04T23:13:35.037Z | false | 28 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 31 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-04T23:13:35.139Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 0 | — | false | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/catalog/map | 200 | 0 | 2026-12-04T23:13:35.163Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 2 | pass | pass · Selected empty state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-04T23:13:35.178Z | false | 6 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:12:04.262Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-04T23:13:35.229Z | false | 5 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-04T23:13:35.252Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 34 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-04T23:13:41.967Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 372 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 371 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-04T23:13:43.636Z | false | 355 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 30 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass · Selected empty state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 20 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 19 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:13:44.928Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/status | 200 | — | 2026-12-04T23:13:44.928Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/status | 200 | — | 2026-12-04T23:13:44.928Z | — | 5 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/status | 200 | — | 2026-12-04T23:13:44.928Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:13:44.928Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 0 | — | false | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/me/devices | 200 | 0 | 2026-12-04T23:13:46.201Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PATCH /api/v1/me/devices/cmx9lo82n02ndig98dza5hbmh | 200 | — | 2026-12-04T23:13:44.928Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/display-settings | 200 | 11 | — | — | 4 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/display-settings | 200 | 11 | 2026-12-04T23:13:46.137Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| PUT /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/feed | 200 | 87 | 2026-12-04T23:13:47.379Z | false | 585 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/feed | 200 | 87 | 2026-12-04T23:13:47.379Z | false | 99 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/feed | 200 | 87 | 2026-12-04T23:13:47.379Z | false | 373 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/events | 202 | — | — | — | 54 | pass | pass |
| POST /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:13:49.137Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 0 | — | false | 14 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/devices | 200 | 0 | 2026-12-04T23:13:49.187Z | false | 17 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/actions | 201 | — | 2026-12-04T23:13:49.741Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/actions | 200 | 1 | 2026-12-04T23:13:49.741Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/actions | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/actions | 200 | 0 | 2026-12-04T23:13:49.777Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/actions/cmx9lobsc02nlig9809w2f8pb/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/update?version=7.0.0&channel=stable | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/devices/cmx9lo82n02ndig98dza5hbmh/update?version=7.0.0&channel=stable | 200 | — | 2026-12-04T23:13:50.380Z | false | 8 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/admin/device-releases | 200 | 0 | 2026-12-04T23:13:50.413Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:12:04.882Z | — | 13 | pass | pass · Unchanged active state. |
| GET /api/v1/s/_iX3SaKPdrFh | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass · Selected empty state; native response. |
| DELETE /api/v1/me/devices/cmx9lo82n02ndig98dza5hbmh | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 285 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 293 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 314 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 446 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:12:06.334Z | false | 22 | pass | pass |
| GET /api/v1/events | 200 | 0 | — | false | 18 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events | 200 | 0 | 2026-12-04T23:12:06.502Z | false | 23 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | false | 21 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | 2026-12-04T23:12:04.142Z | false | 24 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | false | 25 | pass | pass · Selected empty state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | 2026-12-04T23:12:04.142Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:11:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 0 | 2026-12-04T23:11:54.408Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:11:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 0 | 2026-12-04T23:11:54.425Z | false | 11 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 0 | 2026-12-04T23:11:54.448Z | false | 7 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | — | false | 6 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 0 | 2026-12-04T23:11:54.458Z | false | 9 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 0 | 2026-12-04T23:11:54.476Z | false | 13 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | — | false | 13 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 0 | 2026-12-04T23:11:54.539Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 65 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 0 | — | false | 61 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 0 | 2026-12-04T23:11:54.820Z | false | 65 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 0 | — | false | 29 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 0 | 2026-12-04T23:11:54.395Z | false | 32 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 0 | — | false | 19 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 0 | 2026-12-04T23:11:55.227Z | false | 16 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 35 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 0 | — | false | 29 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 0 | 2026-12-04T23:11:54.395Z | false | 29 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:51:54.149Z | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 16 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 0 | 2026-12-04T23:11:54.389Z | false | 22 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:11:54.395Z | false | 10 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 0 | — | false | 12 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 0 | 2026-12-04T23:11:54.448Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 70 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 10 | pass | pass · Selected empty state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:13:57.835Z | false | 14 | pass | pass · Selected empty state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 7 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:12:04.144Z | false | 10 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=empty | 200 | 0 | — | — | 5 | pass | pass · Explicit empty connection comments; isolation/heartbeat have dedicated integration tests. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
