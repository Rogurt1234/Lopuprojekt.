# Isolated mock backend endpoint audit (mock-scenarios-1796425907630-stale)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 46 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 11 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 11 | pass | pass · Selected stale state; native response. |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 160 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 137 | pass | pass · Selected stale state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:14:19.836Z | true | 232 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected stale state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected stale state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:14:19.949Z | false | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 1 | pass | pass · Selected stale state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 295 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:14:14.560Z | false | 11 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:14:14.560Z | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:14:14.560Z | false | 19 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:14:19.262Z | false | 15 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:14:19.262Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:14:19.262Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:14:20.648Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:14:20.659Z | false | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:14:20.671Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:14:03.199Z | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:14:03.199Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:14:03.199Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:14:03.199Z | false | 8 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:14:03.199Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:14:03.199Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 8 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | true | 24 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | true | 33 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | true | 28 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-04T23:14:20.980Z | false | 22 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 8 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-04T23:14:01.697Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-04T23:14:21.022Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:13:59.870Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:13:59.870Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:13:59.870Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | true | 4 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass · Selected stale state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:14:03.199Z | false | 18 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:14:03.199Z | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:14:03.199Z | true | 25 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-04T23:14:21.161Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:13:59.870Z | false | 29 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:13:59.870Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:13:59.870Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-04T23:14:21.241Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:14:01.209Z | true | 27 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | true | 26 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-04T23:14:21.403Z | true | 30 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T23:14:21.464Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-04T23:14:12.227Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-04T23:14:01.175Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 99 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | true | 98 | pass | pass · Selected stale state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | true | 102 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected stale state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-04T23:14:21.812Z | false | 3 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 337 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 276 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-04T23:14:22.722Z | false | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 12 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-04T23:14:22.752Z | false | 14 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:14:03.199Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:14:03.199Z | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:14:03.199Z | false | 8 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:14:24.859Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:14:24.859Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:14:24.859Z | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:14:24.859Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:14:25.027Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:14:25.027Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:14:25.027Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9lp30j0001ig9cn61fd2oy | 200 | — | 2026-12-04T23:14:25.027Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9lp2vu053jig98lp2z4aw4 | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-04T23:14:27.926Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9lp57y053lig987y2n75ci | 200 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9lp57y053lig987y2n75ci | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-04T23:14:29.721Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 214 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 127 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 161 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:14:30.916Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:14:30.916Z | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:14:30.916Z | false | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:13:59.870Z | false | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:13:59.870Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:13:59.870Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:14:32.122Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:14:32.122Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:14:32.122Z | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:14:32.122Z | false | 5 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9lp8hm053pig984705xulg | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T23:13:25.615Z | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T23:13:25.615Z | — | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T23:13:25.615Z | false | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T23:13:25.615Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T23:13:25.615Z | false | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T23:13:25.615Z | false | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-04T23:14:32.848Z | false | 11 | pass | pass · Selected stale state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:14:12.647Z | true | 66 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:14:12.647Z | true | 65 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:14:12.647Z | true | 66 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-04T23:14:33.124Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 11 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 9 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:14:12.106Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:14:12.106Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:14:12.106Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:14:11.513Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:14:11.513Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:14:11.513Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:14:11.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:14:11.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:14:11.000Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:14:11.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:14:11.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:14:11.000Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-04T23:14:11.513Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:14:11.513Z | false | 31 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:14:11.513Z | true | 27 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T23:14:11.513Z | true | 56 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:14:12.667Z | false | 42 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:14:12.667Z | true | 45 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-04T23:14:12.667Z | true | 89 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:14:03.199Z | false | 15 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:14:03.199Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:14:03.199Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:14:12.227Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:14:12.227Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:14:12.227Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:14:12.227Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:00:00.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:14:12.227Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:14:12.227Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:14:12.227Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:14:11.513Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:14:11.513Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:14:11.513Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:14:11.513Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:14:11.513Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:14:11.513Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:14:11.744Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:14:11.758Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:14:03.199Z | false | 11 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:14:03.199Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:14:03.199Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796425800/0/0/0.png | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:14:34.426Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:14:34.426Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:14:34.426Z | false | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:14:34.426Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:14:34.426Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9lpa9l054fig9839pymj1t | 200 | — | 2026-12-04T23:14:34.426Z | — | 14 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:14:35.680Z | false | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:14:35.680Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:14:35.680Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/notifications/cmx9lpb8g0003ig9cozyfb93z/read | 200 | — | 2026-12-04T23:14:35.680Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:14:35.680Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 75 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 19 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:14:37.451Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9lpclm054hig98d5831odf | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:14:38.655Z | — | 25 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-04T23:14:39.896Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:14:39.912Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-04T23:14:39.927Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-04T23:14:39.941Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-04T23:14:39.956Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-04T23:14:39.971Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-04T23:14:39.994Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:14:40.495Z | false | 37 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:14:41.093Z | false | 32 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/505c65c7-0347-41c2-9d49-cf4f3d0afb0c | 200 | 0 | 2026-12-04T23:14:41.085Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/505c65c7-0347-41c2-9d49-cf4f3d0afb0c | 200 | 0 | 2026-12-04T23:14:41.085Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/shelly/505c65c7-0347-41c2-9d49-cf4f3d0afb0c | 200 | 0 | 2026-12-04T23:14:41.085Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/integrations/actions/829a183d-970f-483b-9629-09a5e4d5813f | 200 | — | 2026-12-04T23:14:40.495Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/829a183d-970f-483b-9629-09a5e4d5813f | 200 | — | 2026-12-04T23:14:40.495Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/integrations/actions/829a183d-970f-483b-9629-09a5e4d5813f | 200 | — | 2026-12-04T23:14:40.495Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/505c65c7-0347-41c2-9d49-cf4f3d0afb0c/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/home | 200 | — | 2026-12-04T23:14:41.085Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/home | 200 | — | 2026-12-04T23:14:41.085Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/home | 200 | 2 | 2026-12-04T23:14:41.085Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:14:46.517Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9lpdj3054iig989tl6xwo7/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/505c65c7-0347-41c2-9d49-cf4f3d0afb0c | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:14:49.551Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:14:49.551Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:14:49.551Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:14:49.551Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt | 200 | 0 | 2026-12-04T23:14:49.551Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt | 200 | 0 | 2026-12-04T23:14:49.551Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt | 200 | 1 | 2026-12-04T23:14:49.551Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/households/cmx9lplxr054kig9808uby1nt | 200 | — | 2026-12-04T23:14:49.551Z | false | 25 | pass | pass |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt/space | 200 | — | 2026-12-04T23:14:49.551Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt/space | 200 | — | 2026-12-04T23:14:49.551Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt/space | 200 | 0 | 2026-12-04T23:14:49.551Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt/invites | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/households/cmx9lplxr054kig9808uby1nt/invites | 200 | 0 | 2026-12-04T23:14:50.216Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/invites | 202 | — | 2026-12-04T23:14:50.756Z | false | 24 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/lists | 201 | — | 2026-12-04T23:14:53.786Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9lplxr054kig9808uby1nt/lists/cmx9lpp7e054mig98tmjzz9fn | 200 | — | 2026-12-04T23:14:53.786Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/lists/cmx9lpp7e054mig98tmjzz9fn/items | 201 | — | 2026-12-04T23:14:54.999Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9lplxr054kig9808uby1nt/lists/cmx9lpp7e054mig98tmjzz9fn/items/cmx9lpq53054oig988xecgsbz | 200 | — | 2026-12-04T23:14:54.999Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/notes | 201 | — | 2026-12-04T23:14:56.199Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9lplxr054kig9808uby1nt/notes/cmx9lpr2f054qig98hdk82of0 | 200 | — | 2026-12-04T23:14:56.199Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/reminders | 201 | — | 2026-12-04T23:14:57.409Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9lplxr054kig9808uby1nt/reminders/cmx9lps01054sig98np05f8j6 | 200 | — | 2026-12-04T23:14:57.409Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9lplxr054kig9808uby1nt/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:14:59.212Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx9lplxr054kig9808uby1nt/devices/cmx9lpte4054tig98qbuqa139 | 200 | — | 2026-12-04T23:14:49.551Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx9lpte4054tig98qbuqa139/household | 200 | — | 2026-12-04T23:14:57.409Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9lpte4054tig98qbuqa139/household | 200 | — | 2026-12-04T23:14:57.409Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lpte4054tig98qbuqa139/household | 200 | 1 | 2026-12-04T23:14:57.409Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9lpte4054tig98qbuqa139/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lpte4054tig98qbuqa139/agenda | 200 | 0 | — | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lpte4054tig98qbuqa139/agenda | 200 | 0 | 2026-12-04T23:15:01.174Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lpte4054tig98qbuqa139/household/actions | 200 | — | — | false | 33 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/devices/cmx9lpte4054tig98qbuqa139 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-04T23:15:02.294Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-04T23:15:02.309Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:15:02.883Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/7c641b55-d532-43ed-9fc6-7e0af2850aa8 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-04T23:15:03.523Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-04T23:15:03.550Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:15:04.101Z | false | 57 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/calendars/connections/2bd76130-ca86-4cb8-986b-e1dde4171c4e | 200 | — | 2026-12-04T23:15:04.101Z | false | 30 | pass | pass |
| POST /api/v1/me/calendars/connections/2bd76130-ca86-4cb8-986b-e1dde4171c4e/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/2bd76130-ca86-4cb8-986b-e1dde4171c4e | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/lists/cmx9lpp7e054mig98tmjzz9fn/items/cmx9lpq53054oig988xecgsbz | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/lists/cmx9lpp7e054mig98tmjzz9fn | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/notes/cmx9lpr2f054qig98hdk82of0 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt/reminders/cmx9lps01054sig98np05f8j6 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lplxr054kig9808uby1nt | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 68 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 69 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 102 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-04T23:15:11.661Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 70 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 65 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 68 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 65 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 67 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 68 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | true | 72 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | true | 65 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 115 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | true | 114 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | true | 121 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-04T23:15:12.685Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-04T23:15:12.717Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-04T23:15:12.784Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-04T23:15:04.094Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-04T23:15:12.816Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 16 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 11 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 21 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-04T23:15:14.022Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-04T23:15:14.047Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-04T23:15:14.580Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-04T23:15:15.193Z | true | 4 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:15:15.766Z | false | 14 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:15:15.766Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:15:15.766Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/857493a9-b32d-493a-8e9f-81e4049c9f4b | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:15:17.601Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:15:17.601Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:15:17.601Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:15:17.601Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9lq7kw055pig98cx89n44w/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lp0ro053hig982oxg0why | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lp0ro053hig982oxg0why | 200 | — | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lp0ro053hig982oxg0why | 200 | — | 2026-12-04T23:15:04.094Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-424389ad9ee559485dc3 | 200 | 1 | 2026-12-04T23:15:12.761Z | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-424389ad9ee559485dc3 | 200 | 1 | 2026-12-04T23:15:12.761Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-424389ad9ee559485dc3 | 200 | 1 | 2026-12-04T23:15:12.761Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/admin/users/cmx9lq3uh0004ig9cgl9a4skr | 200 | — | 2026-12-04T23:15:12.761Z | false | 29 | pass | pass |
| PATCH /api/v1/admin/users/cmx9lq3uh0004ig9cgl9a4skr | 200 | — | 2026-12-04T23:15:12.761Z | false | 25 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-04T23:15:19.484Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 37 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:12:05.396Z | true | 28 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | true | 18 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 21 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:13:25.615Z | false | 18 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:13:25.615Z | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:13:25.615Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:15:20.621Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T23:15:20.631Z | false | 21 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T23:15:20.631Z | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T23:15:20.631Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lp0ro053hig982oxg0why | 200 | 50 | 2026-12-04T23:15:20.694Z | false | 13 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9lp0ro053hig982oxg0why | 200 | 50 | 2026-12-04T23:15:20.705Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lp0ro053hig982oxg0why | 200 | 50 | 2026-12-04T23:15:20.718Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-04T23:15:20.760Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:15:21.218Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-04T23:13:18.912Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-04T23:13:18.912Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/experiments | 200 | 2 | 2026-12-04T23:13:18.912Z | true | 17 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:15:23.037Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9lqbrw0580ig98lt0gpph1 | 200 | — | 2026-12-04T23:15:23.037Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lqbrw0580ig98lt0gpph1/results | 200 | 0 | 2026-12-04T23:15:23.037Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lqbrw0580ig98lt0gpph1/results | 200 | 0 | 2026-12-04T23:15:23.037Z | true | 16 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/experiments/cmx9lqbrw0580ig98lt0gpph1/results | 200 | 0 | 2026-12-04T23:15:23.037Z | true | 20 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-04T23:15:23.763Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/experiments/cmx9lqbrw0580ig98lt0gpph1/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/experiments | 200 | 0 | — | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/experiments | 200 | 0 | 2026-12-04T23:15:24.287Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/experiments/cmx9lqbrw0580ig98lt0gpph1/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:15:24.879Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/releases?version=0.0.0-audit.probe64a4f481374a89f2 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/releases?version=0.0.0-audit.probe64a4f481374a89f2 | 200 | 0 | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/releases?version=0.0.0-audit.probe64a4f481374a89f2 | 200 | 0 | 2026-12-04T23:15:25.503Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/releases/cmx9lqdn2058big98jpcs9syw/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/translations | 200 | 0 | — | false | 20 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:14:12.667Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:14:12.667Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/coverage | 404 | — | — | — | 21 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/story-summary | 404 | — | — | — | 24 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 12 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:15:29.092Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:13:25.615Z | false | 24 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:13:25.615Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:13:25.615Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-04T23:13:25.947Z | false | 17 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-04T23:13:25.947Z | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 3 | 2026-12-04T23:13:25.947Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:15:29.683Z | false | 21 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/analytics-settings | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/analytics-settings | 200 | — | — | true | 333 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/analytics-settings | 200 | — | 2026-12-04T23:15:13.341Z | true | 24 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/feedback | 201 | — | 2026-12-04T23:15:30.901Z | false | 17 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/feature-flags | 200 | 49 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/feature-flags | 200 | 49 | 2026-12-04T23:15:23.720Z | true | 7 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lp0ro053hig982oxg0why&paired=true&online=true | 200 | 1 | 2026-12-04T23:15:31.493Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lp0ro053hig982oxg0why&paired=true&online=true | 200 | 1 | 2026-12-04T23:15:31.493Z | false | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9lp0ro053hig982oxg0why&paired=true&online=true | 200 | 1 | 2026-12-04T23:15:31.493Z | false | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy | 200 | — | 2026-12-04T23:15:31.493Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy | 200 | — | 2026-12-04T23:15:31.493Z | true | 12 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy | 200 | — | 2026-12-04T23:15:31.493Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:15:32.115Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9lqis3059eig980k6hh5cl | 200 | — | 2026-12-04T23:15:32.115Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lqadd057rig98x79ysgcy | 200 | 1 | 2026-12-04T23:15:32.115Z | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lqadd057rig98x79ysgcy | 200 | 1 | 2026-12-04T23:15:32.115Z | true | 11 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lqadd057rig98x79ysgcy | 200 | 1 | 2026-12-04T23:15:32.115Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9lqis3059eig980k6hh5cl | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:15:33.925Z | false | 18 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:15:33.925Z | false | 11 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:15:33.925Z | true | 17 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:15:33.925Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/broadcasts | 200 | 1 | 2026-12-04T23:15:33.925Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/broadcasts | 200 | 1 | 2026-12-04T23:15:33.925Z | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/broadcasts | 200 | 1 | 2026-12-04T23:15:33.925Z | true | 9 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9lqk6d059sig98c9ziqv3q | 204 | — | — | — | 22 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9lq3um0005ig9c6572b6t4 | 200 | — | 2026-12-04T23:15:35.152Z | false | 20 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:15:35.152Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:15:35.152Z | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:15:35.152Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9lq3um0005ig9c6572b6t4 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:15:30.901Z | false | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:15:30.901Z | true | 21 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:15:30.901Z | true | 21 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9lq3uq0007ig9cztlknwwp | 200 | — | 2026-12-04T23:15:12.771Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx9lqadd057rig98x79ysgcy/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9lqadd057rig98x79ysgcy/log-consents | 200 | 0 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/devices/cmx9lqadd057rig98x79ysgcy/log-consents | 200 | 0 | 2026-12-04T23:15:36.401Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/me/devices/cmx9lqadd057rig98x79ysgcy/log-consents | 201 | — | 2026-12-04T23:15:36.969Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 202 | — | 2026-12-04T23:15:37.586Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 200 | 1 | 2026-12-04T23:15:37.586Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 200 | 1 | 2026-12-04T23:15:37.586Z | true | 13 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 200 | 1 | 2026-12-04T23:15:37.586Z | true | 14 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 200 | 1 | 2026-12-04T23:15:37.586Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 200 | 1 | 2026-12-04T23:15:37.586Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqadd057rig98x79ysgcy/log-requests | 200 | 1 | 2026-12-04T23:15:37.586Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqadd057rig98x79ysgcy/log-requests/cmx9lqn0205aoig9833osyg9t/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests/cmx9lqn0205aoig9833osyg9t | 200 | 1 | 2026-12-04T23:15:37.586Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests/cmx9lqn0205aoig9833osyg9t | 200 | 1 | 2026-12-04T23:15:37.586Z | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices/cmx9lqadd057rig98x79ysgcy/log-requests/cmx9lqn0205aoig9833osyg9t | 200 | 1 | 2026-12-04T23:15:37.586Z | true | 13 | pass | pass · Selected stale state; canonical response. |
| DELETE /api/v1/me/devices/cmx9lqadd057rig98x79ysgcy/log-consents/cmx9lqmix05akig98nyev8jyc | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 106 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | true | 18 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-04T23:15:39.135Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | true | 7 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | true | 19 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-04T23:15:39.196Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-04T23:15:39.218Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | true | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-04T23:15:39.233Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:14:11.513Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | true | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-04T23:15:39.274Z | true | 5 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-04T23:15:39.296Z | false | 8 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 33 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-04T23:15:46.086Z | false | 5 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 338 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | true | 376 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-04T23:15:47.719Z | true | 345 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 17 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:15:48.994Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/status | 200 | — | 2026-12-04T23:15:48.994Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/status | 200 | — | 2026-12-04T23:15:48.994Z | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/status | 200 | — | 2026-12-04T23:15:48.994Z | false | 9 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:15:48.994Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:15:48.994Z | false | 4 | pass | pass · Selected stale state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:15:48.994Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| PATCH /api/v1/me/devices/cmx9lqvsy05b5ig98x4wl72x0 | 200 | — | 2026-12-04T23:15:48.994Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/display-settings | 200 | 11 | 2026-12-04T23:15:50.218Z | false | 7 | pass | pass · Selected stale state; canonical response. |
| PUT /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/feed | 200 | 87 | 2026-12-04T23:15:51.472Z | false | 550 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/feed | 200 | 87 | 2026-12-04T23:15:52.023Z | true | 524 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/feed | 200 | 87 | 2026-12-04T23:15:52.023Z | true | 338 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/events | 202 | — | — | — | 74 | pass | pass |
| POST /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:15:53.593Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:15:53.593Z | false | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:15:53.593Z | false | 16 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/actions | 201 | — | 2026-12-04T23:15:54.197Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/actions | 200 | 1 | 2026-12-04T23:15:54.197Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/actions | 200 | 1 | 2026-12-04T23:15:54.197Z | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/actions | 200 | 1 | 2026-12-04T23:15:54.197Z | false | 8 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/actions/cmx9lqzth05bdig98bdg6mg83/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/devices/cmx9lqvsy05b5ig98x4wl72x0/update?version=7.0.0&channel=stable | 200 | — | 2026-12-04T23:15:54.827Z | false | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 12 | pass | pass · Selected stale state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:12:04.882Z | — | 11 | pass | pass · Unchanged active state. |
| GET /api/v1/s/8IocK5Iy2IRh | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 54 | pass | pass · Selected stale state; native response. |
| DELETE /api/v1/me/devices/cmx9lqvsy05b5ig98x4wl72x0 | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 296 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 287 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 316 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 433 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:14:12.667Z | false | 26 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:14:12.667Z | true | 23 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:14:12.667Z | true | 29 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | false | 24 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | true | 22 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | 2026-12-04T23:12:04.142Z | true | 31 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | false | 26 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | true | 22 | pass | pass · Selected stale state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | 2026-12-04T23:12:04.142Z | true | 23 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:14:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:14:00.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:14:00.000Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:14:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:14:00.000Z | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:14:00.000Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | true | 5 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | true | 6 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | true | 6 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | true | 11 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | true | 15 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | true | 19 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | true | 51 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 59 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | true | 64 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-04T23:14:03.620Z | true | 60 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | true | 25 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-04T23:14:03.270Z | true | 28 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | true | 15 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-04T23:14:03.956Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | true | 25 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-04T23:14:03.270Z | true | 32 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:54:03.199Z | false | 23 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:54:03.199Z | true | 14 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:54:03.199Z | true | 16 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 8 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:14:03.270Z | true | 8 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | true | 9 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | true | 10 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | true | 10 | pass | pass · Selected stale state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:13:57.835Z | true | 12 | pass | pass · Selected stale state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 10 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 17 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:12:04.144Z | false | 10 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=stale | 200 | 1 | 2026-12-04T05:30:00.000Z | true | 7 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
