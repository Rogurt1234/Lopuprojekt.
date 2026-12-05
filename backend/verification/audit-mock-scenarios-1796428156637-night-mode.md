# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-night-mode)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 52 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected night-mode state; native response. |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 424 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 209 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T00:32:00.793Z | false | 283 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T00:32:00.899Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 307 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:31:55.185Z | false | 13 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:31:55.185Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T00:31:55.185Z | false | 22 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:31:59.812Z | false | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:31:59.812Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T00:31:59.812Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T00:32:01.595Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T00:32:01.608Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-05T00:32:01.620Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:31:43.616Z | false | 9 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:31:43.616Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T00:31:43.616Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:31:43.616Z | false | 9 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:31:43.616Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:31:43.616Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 24 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 36 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 22 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 29 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:32:01.944Z | false | 25 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T00:31:42.115Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:32:01.989Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:31:40.348Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:31:40.348Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T00:31:40.348Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:31:43.616Z | false | 19 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:31:43.616Z | false | 19 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T00:31:43.616Z | false | 24 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:32:02.133Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:31:40.348Z | false | 31 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:31:40.348Z | false | 14 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T00:31:40.348Z | false | 20 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:32:02.217Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 24 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T00:31:41.679Z | false | 28 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 28 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:32:02.387Z | false | 31 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:32:02.452Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T00:31:52.765Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T00:31:41.642Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 104 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 125 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:32:02.841Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 337 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:32:03.749Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:32:03.781Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 29 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:31:43.616Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:31:43.616Z | — | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:31:43.616Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:32:05.887Z | — | 21 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:32:05.887Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:32:05.887Z | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:32:05.887Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:32:06.046Z | false | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:32:06.046Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:32:06.046Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9ogzha0001igxolr64fuk6 | 200 | — | 2026-12-05T00:32:06.046Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9ogzcv0t1jigpwxruti2ou | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:32:08.946Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9oh1ot0t1ligpwo8e792ib | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9oh1ot0t1ligpwo8e792ib | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:32:10.741Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 154 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 28 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 63 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:32:11.944Z | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:32:11.944Z | — | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:32:11.944Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:31:40.348Z | false | 16 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:31:40.348Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:31:40.348Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:32:13.147Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:32:13.147Z | — | 4 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:32:13.147Z | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:32:13.147Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9oh4yj0t1pigpwe377zuom | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 20 | 2026-12-05T00:31:06.057Z | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 20 | 2026-12-05T00:31:06.057Z | — | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/jobs | 200 | 20 | 2026-12-05T00:31:06.057Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/status | 200 | 20 | 2026-12-05T00:31:06.057Z | false | 12 | pass | pass |
| GET /api/v1/admin/status | 200 | 20 | 2026-12-05T00:31:06.057Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/status | 200 | 20 | 2026-12-05T00:31:06.057Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:32:13.859Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 28 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:31:53.219Z | true | 65 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:31:53.219Z | true | 63 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T00:31:53.219Z | true | 62 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:32:14.108Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 9 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 7 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 7 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 42 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 9 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 7 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:31:52.640Z | false | 8 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:31:52.640Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T00:31:52.640Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 6 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T23:31:52.084Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:31:52.084Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:31:52.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:31:52.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T00:31:52.000Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:31:52.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:31:52.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T00:31:52.000Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T00:31:52.084Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:31:52.084Z | false | 28 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T00:31:52.084Z | false | 21 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T00:31:52.084Z | false | 55 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:31:53.241Z | false | 40 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T00:31:53.241Z | false | 42 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T00:31:53.241Z | false | 74 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:31:43.616Z | false | 14 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:31:43.616Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T00:31:43.616Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T00:31:52.765Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:31:52.765Z | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:31:52.765Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T00:31:52.765Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:30:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:30:00.000Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:30:00.000Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:30:00.000Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:31:52.765Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:31:52.765Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T02:31:52.765Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:31:52.084Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:31:52.084Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T00:31:52.084Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:31:52.084Z | false | 5 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:31:52.084Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T00:31:52.084Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T00:31:52.298Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T00:31:52.311Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T00:31:53.344Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:30:00.000Z | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T00:30:00.000Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796430600/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:32:15.353Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:32:15.353Z | false | 4 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:32:15.353Z | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:32:15.353Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:32:15.353Z | — | 10 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9oh6nt0t2figpwrcn495ic | 200 | — | 2026-12-05T00:32:15.353Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:32:16.624Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:32:16.624Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:32:16.624Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/notifications/cmx9oh7n40003igxoio7gtzuz/read | 200 | — | 2026-12-05T00:32:16.624Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:32:16.624Z | false | 14 | pass | pass · Replay strictly after Last-Event-ID 684 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=night-mode&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 14 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:32:18.408Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9oh90n0t2higpwz214ieab | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:32:19.618Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:32:20.853Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:32:20.875Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:32:20.895Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:32:20.910Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:32:20.923Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:32:20.938Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:32:20.961Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:32:21.451Z | false | 37 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:32:22.058Z | false | 39 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/b3a02e3e-c686-4716-b0bf-6a16aa6bd0f5 | 200 | 0 | 2026-12-05T00:32:22.049Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/b3a02e3e-c686-4716-b0bf-6a16aa6bd0f5 | 200 | 0 | 2026-12-05T00:32:22.049Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/shelly/b3a02e3e-c686-4716-b0bf-6a16aa6bd0f5 | 200 | 0 | 2026-12-05T00:32:22.049Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/integrations/actions/443356f4-ab52-4b44-b2d0-6b8ddf389f15 | 200 | — | 2026-12-05T00:32:21.451Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/443356f4-ab52-4b44-b2d0-6b8ddf389f15 | 200 | — | 2026-12-05T00:32:21.451Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/integrations/actions/443356f4-ab52-4b44-b2d0-6b8ddf389f15 | 200 | — | 2026-12-05T00:32:21.451Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/b3a02e3e-c686-4716-b0bf-6a16aa6bd0f5/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/home | 200 | — | 2026-12-05T00:32:22.049Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/home | 200 | — | 2026-12-05T00:32:22.049Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/home | 200 | 2 | 2026-12-05T00:32:22.049Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:32:27.498Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9oh9ya0t2iigpwssde9jhr/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/b3a02e3e-c686-4716-b0bf-6a16aa6bd0f5 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:32:30.535Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:32:30.535Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:32:30.535Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:32:30.535Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf | 200 | 0 | 2026-12-05T00:32:30.535Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf | 200 | 0 | 2026-12-05T00:32:30.535Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf | 200 | 1 | 2026-12-05T00:32:30.535Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf | 200 | — | 2026-12-05T00:32:30.535Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/space | 200 | — | 2026-12-05T00:32:30.535Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/space | 200 | — | 2026-12-05T00:32:30.535Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/space | 200 | 0 | 2026-12-05T00:32:30.535Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/invites | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/invites | 200 | 0 | — | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/invites | 200 | 0 | 2026-12-05T00:32:31.220Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/invites | 202 | — | 2026-12-05T00:32:31.743Z | false | 13 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/lists | 201 | — | 2026-12-05T00:32:34.760Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/lists/cmx9ohlmw0t2migpw7aiz0984 | 200 | — | 2026-12-05T00:32:34.760Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/lists/cmx9ohlmw0t2migpw7aiz0984/items | 201 | — | 2026-12-05T00:32:35.992Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/lists/cmx9ohlmw0t2migpw7aiz0984/items/cmx9ohml40t2oigpwpzzc1vmj | 200 | — | 2026-12-05T00:32:35.992Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/notes | 201 | — | 2026-12-05T00:32:37.214Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/notes/cmx9ohnj10t2qigpwnhyrklpm | 200 | — | 2026-12-05T00:32:37.214Z | false | 24 | pass | pass |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/reminders | 201 | — | 2026-12-05T00:32:38.426Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/reminders/cmx9ohogq0t2sigpwnw4bchz3 | 200 | — | 2026-12-05T00:32:38.426Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:32:40.241Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/devices/cmx9ohpv50t2tigpwslu3m9id | 200 | — | 2026-12-05T00:32:30.535Z | false | 38 | pass | pass |
| GET /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/household | 200 | — | 2026-12-05T00:32:38.426Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/household | 200 | — | 2026-12-05T00:32:38.426Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/household | 200 | 1 | 2026-12-05T00:32:38.426Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/agenda | 200 | 0 | — | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/agenda | 200 | 0 | 2026-12-05T00:32:42.167Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9ohpv50t2tigpwslu3m9id/household/actions | 200 | — | — | false | 35 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/devices/cmx9ohpv50t2tigpwslu3m9id | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:32:43.311Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:32:43.326Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:32:43.888Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/b164e33e-c508-4f3c-b216-d555e51f32bf | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:32:44.518Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:32:44.543Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:32:45.099Z | false | 50 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 27 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/calendars/connections/5c8affb3-a542-409e-be7d-b2843d577f37 | 200 | — | 2026-12-05T00:32:45.099Z | false | 30 | pass | pass |
| POST /api/v1/me/calendars/connections/5c8affb3-a542-409e-be7d-b2843d577f37/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/5c8affb3-a542-409e-be7d-b2843d577f37 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/lists/cmx9ohlmw0t2migpw7aiz0984/items/cmx9ohml40t2oigpwpzzc1vmj | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/lists/cmx9ohlmw0t2migpw7aiz0984 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/notes/cmx9ohnj10t2qigpwnhyrklpm | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf/reminders/cmx9ohogq0t2sigpwnw4bchz3 | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9ohidj0t2kigpwz7rkqqhf | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 79 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 92 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 81 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:32:52.653Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 65 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 64 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 64 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 70 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 123 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 116 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 123 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:32:53.669Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:32:53.686Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 2 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:32:53.746Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:32:45.093Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:32:53.772Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 18 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 21 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:32:54.987Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:32:55.011Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:32:55.551Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 1 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:32:56.165Z | false | 4 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:32:56.736Z | false | 15 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:32:56.736Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:32:56.736Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/84e16a4a-fdd1-41a5-ba66-f995604884ac | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:32:58.552Z | false | 13 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:32:58.552Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:32:58.552Z | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:32:58.552Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9oi3zr0t3pigpwp8k54gyz/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ogx8u0t1higpwobwjhssf | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ogx8u0t1higpwobwjhssf | 200 | — | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ogx8u0t1higpwobwjhssf | 200 | — | 2026-12-05T00:32:45.093Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-48902f2aaab2c98e0575 | 200 | 1 | 2026-12-05T00:32:53.723Z | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-48902f2aaab2c98e0575 | 200 | 1 | 2026-12-05T00:32:53.723Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-48902f2aaab2c98e0575 | 200 | 1 | 2026-12-05T00:32:53.723Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/admin/users/cmx9oi09n0004igxozg0049lt | 200 | — | 2026-12-05T00:32:53.723Z | false | 27 | pass | pass |
| PATCH /api/v1/admin/users/cmx9oi09n0004igxozg0049lt | 200 | — | 2026-12-05T00:32:53.723Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 15 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:33:00.434Z | false | 20 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 40 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 21 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:31:06.057Z | false | 14 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:31:06.057Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T00:31:06.057Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:33:01.586Z | false | 16 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-05T00:33:01.598Z | false | 23 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-05T00:33:01.598Z | false | 17 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-05T00:33:01.598Z | false | 23 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9ogx8u0t1higpwobwjhssf | 200 | 50 | 2026-12-05T00:33:01.662Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9ogx8u0t1higpwobwjhssf | 200 | 50 | 2026-12-05T00:33:01.673Z | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9ogx8u0t1higpwobwjhssf | 200 | 50 | 2026-12-05T00:33:01.684Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:33:01.724Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:33:02.184Z | — | 25 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 11 | 2026-12-05T00:30:59.396Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 11 | 2026-12-05T00:30:59.396Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/experiments | 200 | 11 | 2026-12-05T00:30:59.396Z | false | 18 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:33:04.030Z | false | 21 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9oi87x0t60igpw256tj29q | 200 | — | 2026-12-05T00:33:04.030Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9oi87x0t60igpw256tj29q/results | 200 | 0 | 2026-12-05T00:33:04.030Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9oi87x0t60igpw256tj29q/results | 200 | 0 | 2026-12-05T00:33:04.030Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/experiments/cmx9oi87x0t60igpw256tj29q/results | 200 | 0 | 2026-12-05T00:33:04.030Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:33:04.728Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/experiments/cmx9oi87x0t60igpw256tj29q/events | 202 | — | — | false | 11 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/experiments | 200 | 0 | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/experiments | 200 | 0 | 2026-12-05T00:33:05.282Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/experiments/cmx9oi87x0t60igpw256tj29q/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:33:05.890Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/releases?version=0.0.0-audit.probefd910920398a22ff | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/releases?version=0.0.0-audit.probefd910920398a22ff | 200 | 0 | — | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/releases?version=0.0.0-audit.probefd910920398a22ff | 200 | 0 | 2026-12-05T00:33:06.510Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/releases/cmx9oia3d0t6bigpwilkk9n6k/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/translations | 200 | 0 | — | false | 32 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 19 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T00:31:53.241Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T00:31:53.241Z | false | 13 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/narration | 200 | — | — | false | 27 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/coverage | 404 | — | — | — | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/story-summary | 404 | — | — | — | 21 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 11 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:33:10.102Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:31:06.057Z | false | 22 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:31:06.057Z | false | 9 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T00:31:06.057Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T00:31:06.402Z | false | 21 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T00:31:06.402Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T00:31:06.402Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:33:10.688Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/analytics-settings | 200 | — | — | false | 318 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/analytics-settings | 200 | — | 2026-12-05T00:32:54.315Z | false | 26 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/feedback | 201 | — | 2026-12-05T00:33:11.899Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/feature-flags | 200 | 49 | 2026-12-05T00:33:04.702Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9ogx8u0t1higpwobwjhssf&paired=true&online=true | 200 | 1 | 2026-12-05T00:33:12.495Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9ogx8u0t1higpwobwjhssf&paired=true&online=true | 200 | 1 | 2026-12-05T00:33:12.495Z | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9ogx8u0t1higpwobwjhssf&paired=true&online=true | 200 | 1 | 2026-12-05T00:33:12.495Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l | 200 | — | 2026-12-05T00:33:12.495Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l | 200 | — | 2026-12-05T00:33:12.495Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l | 200 | — | 2026-12-05T00:33:12.495Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:33:13.104Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9oif800t7eigpwuqxgeseq | 200 | — | 2026-12-05T00:33:13.104Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9oi6sn0t5rigpwvmegec9l | 200 | 1 | 2026-12-05T00:33:13.104Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9oi6sn0t5rigpwvmegec9l | 200 | 1 | 2026-12-05T00:33:13.104Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9oi6sn0t5rigpwvmegec9l | 200 | 1 | 2026-12-05T00:33:13.104Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9oif800t7eigpwuqxgeseq | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:33:14.940Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:33:14.940Z | false | 12 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:33:14.940Z | false | 17 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:33:14.940Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/broadcasts | 200 | 1 | 2026-12-05T00:33:14.940Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/broadcasts | 200 | 1 | 2026-12-05T00:33:14.940Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/broadcasts | 200 | 1 | 2026-12-05T00:33:14.940Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9oigmz0t7sigpwj6pxng2w | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9oi09t0005igxoick6dw3l | 200 | — | 2026-12-05T00:33:16.151Z | false | 25 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:33:16.151Z | false | 14 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:33:16.151Z | false | 21 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:33:16.151Z | false | 22 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9oi09t0005igxoick6dw3l | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:33:11.899Z | false | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:33:11.899Z | false | 29 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:33:11.899Z | false | 30 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9oi09x0007igxorimhwata | 200 | — | 2026-12-05T00:32:53.734Z | false | 20 | pass | pass |
| GET /api/v1/me/devices/cmx9oi6sn0t5rigpwvmegec9l/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/devices/cmx9oi6sn0t5rigpwvmegec9l/log-consents | 200 | 0 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/devices/cmx9oi6sn0t5rigpwvmegec9l/log-consents | 200 | 0 | 2026-12-05T00:33:17.391Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/me/devices/cmx9oi6sn0t5rigpwvmegec9l/log-consents | 201 | — | 2026-12-05T00:33:17.968Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 202 | — | 2026-12-05T00:33:18.581Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 15 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests/cmx9oijg40t8oigpwok8ixcrp/result | 200 | — | — | false | 21 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests/cmx9oijg40t8oigpwok8ixcrp | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests/cmx9oijg40t8oigpwok8ixcrp | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 15 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices/cmx9oi6sn0t5rigpwvmegec9l/log-requests/cmx9oijg40t8oigpwok8ixcrp | 200 | 1 | 2026-12-05T00:33:18.581Z | false | 17 | pass | pass · Selected night-mode state; canonical response. |
| DELETE /api/v1/me/devices/cmx9oi6sn0t5rigpwvmegec9l/log-consents/cmx9oiiz30t8kigpweicbv3sz | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 36 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 32 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 138 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 14 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:33:20.178Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 18 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:33:20.237Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:33:20.260Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:33:20.278Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T00:31:52.084Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:33:20.322Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:33:20.345Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 34 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 29 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:33:27.078Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 417 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 440 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:33:28.874Z | false | 372 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 15 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 16 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:33:30.145Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/status | 200 | — | 2026-12-05T00:33:30.145Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/status | 200 | — | 2026-12-05T00:33:30.145Z | — | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/status | 200 | — | 2026-12-05T00:33:30.145Z | false | 9 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:33:30.145Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:33:30.145Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:33:30.145Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| PATCH /api/v1/me/devices/cmx9oisdd0t95igpwaw5snfyi | 200 | — | 2026-12-05T00:33:30.145Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/display-settings | 200 | 11 | — | — | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/display-settings | 200 | 11 | 2026-12-05T00:33:31.364Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| PUT /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/feed | 200 | 87 | 2026-12-05T00:33:32.629Z | false | 532 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/feed | 200 | 87 | 2026-12-05T00:33:33.161Z | false | 487 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/feed | 200 | 87 | 2026-12-05T00:33:33.161Z | false | 342 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/events | 202 | — | — | — | 86 | pass | pass |
| POST /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:33:34.701Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:33:34.701Z | false | 14 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:33:34.701Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/actions | 201 | — | 2026-12-05T00:33:35.300Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/actions | 200 | 1 | 2026-12-05T00:33:35.300Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/actions | 200 | 1 | 2026-12-05T00:33:35.300Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/actions | 200 | 1 | 2026-12-05T00:33:35.300Z | false | 6 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/actions/cmx9oiwcj0t9digpwfmx7ot71/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/devices/cmx9oisdd0t95igpwaw5snfyi/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:33:35.934Z | false | 7 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 12 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 11 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 12 | pass | pass · Selected night-mode state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 14 | pass | pass · Unchanged active state. |
| GET /api/v1/s/tUapVTBMx4C1 | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 39 | pass | pass · Selected night-mode state; native response. |
| DELETE /api/v1/me/devices/cmx9oisdd0t95igpwaw5snfyi | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 289 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 276 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 290 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 397 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:31:53.241Z | false | 21 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:31:53.241Z | false | 20 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T00:31:53.241Z | false | 27 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | false | 20 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-05T00:27:43.854Z | false | 24 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 20 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | false | 19 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-05T00:27:43.854Z | false | 22 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:31:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:31:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T00:31:00.000Z | false | 10 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:31:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:31:00.000Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T00:31:00.000Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 41 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 61 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 56 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T00:31:44.009Z | false | 70 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 26 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T00:31:43.678Z | false | 29 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 12 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T00:31:44.352Z | false | 14 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 24 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 23 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T00:31:43.678Z | false | 26 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:11:43.616Z | false | 22 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:11:43.616Z | false | 13 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T00:11:43.616Z | false | 16 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 5 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T00:31:43.678Z | false | 8 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 8 | pass | pass · Selected night-mode state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 11 | pass | pass · Selected night-mode state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=night-mode&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 9 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=night-mode&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 9 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
