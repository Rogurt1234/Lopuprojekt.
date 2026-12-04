# Isolated mock backend endpoint audit (mock-scenarios-1796425907630-error-not-configured)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 53 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 13 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /health/ready | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 171 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 164 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 172 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 302 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:18:26.692Z | false | 14 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:18:25.077Z | false | 12 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:18:12.211Z | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:18:12.211Z | false | 8 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 21 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:18:08.676Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:18:12.211Z | false | 20 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:18:08.676Z | false | 29 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 26 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 29 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 103 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 106 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 112 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 2 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 339 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 300 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/auth/me | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| GET /api/v1/me/preferences | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/preferences | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 26 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:18:12.211Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:18:37.807Z | — | 10 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:18:37.807Z | — | 6 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:18:37.997Z | false | 7 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9lui7h0001igd81q5renyp | 200 | — | 2026-12-04T23:18:37.997Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9lui270af3ig987ud7ia4p | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9luked0af5ig98h8cnimna | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9luked0af5ig98h8cnimna | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 190 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 143 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 165 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:18:43.870Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:18:08.676Z | false | 17 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:18:45.078Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:18:45.078Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9luno50af9ig98pphkxq66 | 204 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 6 | 2026-12-04T23:17:33.377Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/status | 200 | 6 | 2026-12-04T23:17:33.377Z | false | 14 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 36 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:18:24.424Z | true | 66 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 65 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 81 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 25 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 9 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 12 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 11 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:18:23.739Z | false | 7 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:18:23.008Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:18:23.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:18:23.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:18:23.008Z | false | 37 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 31 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:18:24.450Z | false | 53 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 41 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 68 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:18:12.211Z | false | 18 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/ferries | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/ferries | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:18:23.885Z | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/transport/roads | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:15:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:18:23.885Z | false | 13 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:18:23.008Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:18:23.008Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/predictions | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:18:12.211Z | false | 14 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:10:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796425800/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:18:47.309Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:18:47.309Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:18:47.309Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9lupe50afzig98lchrlcqi | 200 | — | 2026-12-04T23:18:47.309Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:18:48.563Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/notifications/cmx9luqcz0003igd8fwjzj1d7/read | 200 | — | 2026-12-04T23:18:48.563Z | — | 14 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:18:48.563Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 211 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 9 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:18:50.336Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9lurq80ag1ig988ve9kw0i | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:18:51.541Z | — | 19 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:18:53.393Z | false | 40 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:18:53.994Z | false | 27 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/924812cc-8c64-4b68-a68b-ab78f7a7c97b | 200 | 0 | 2026-12-04T23:18:53.986Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/924812cc-8c64-4b68-a68b-ab78f7a7c97b | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/shelly/924812cc-8c64-4b68-a68b-ab78f7a7c97b | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/integrations/actions/1857b11a-ec41-446a-9cab-b9d8e1b540a9 | 200 | — | 2026-12-04T23:18:53.393Z | false | 4 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/1857b11a-ec41-446a-9cab-b9d8e1b540a9 | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/integrations/actions/1857b11a-ec41-446a-9cab-b9d8e1b540a9 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/924812cc-8c64-4b68-a68b-ab78f7a7c97b/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/home | 200 | — | 2026-12-04T23:18:53.986Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/home | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/home | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/home/actions | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:18:59.433Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9lusno0ag2ig98i2yuyxkx/home-commands/audit-missing/result | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/924812cc-8c64-4b68-a68b-ab78f7a7c97b | 204 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:19:02.471Z | false | 13 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:19:02.471Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw | 200 | 0 | 2026-12-04T23:19:02.471Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/households/cmx9lv13a0ag4ig981d8f40pw | 200 | — | 2026-12-04T23:19:02.471Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/space | 200 | — | 2026-12-04T23:19:02.471Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/space | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/space | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/invites | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/invites | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/invites | 202 | — | 2026-12-04T23:19:03.681Z | false | 14 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/lists | 201 | — | 2026-12-04T23:19:06.708Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/lists/cmx9lv4cz0ag6ig98vo0ncr6z | 200 | — | 2026-12-04T23:19:06.708Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/lists/cmx9lv4cz0ag6ig98vo0ncr6z/items | 201 | — | 2026-12-04T23:19:07.911Z | false | 23 | pass | pass |
| PATCH /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/lists/cmx9lv4cz0ag6ig98vo0ncr6z/items/cmx9lv5af0ag8ig98b0tlzrar | 200 | — | 2026-12-04T23:19:07.911Z | false | 24 | pass | pass |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/notes | 201 | — | 2026-12-04T23:19:09.124Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/notes/cmx9lv6830agaig98e4ruzjf4 | 200 | — | 2026-12-04T23:19:09.124Z | false | 23 | pass | pass |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/reminders | 201 | — | 2026-12-04T23:19:10.332Z | false | 25 | pass | pass |
| PATCH /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/reminders/cmx9lv75o0agcig98pbt9hl7b | 200 | — | 2026-12-04T23:19:10.332Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/notices/missing/read | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:19:12.150Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/devices/cmx9lv8k50agdig98nwrgb3qf | 200 | — | 2026-12-04T23:19:02.471Z | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/household | 200 | — | 2026-12-04T23:19:10.332Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/household | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/household | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/agenda | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/agenda | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lv8k50agdig98nwrgb3qf/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/devices/cmx9lv8k50agdig98nwrgb3qf | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:19:15.798Z | false | 30 | pass | pass |
| DELETE /api/v1/me/parcels/160c6e2e-5fe1-4d2a-88d8-faaa986a6211 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:19:17.011Z | false | 52 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 30 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/calendars/connections/eef268e3-181e-4a51-9fbf-0605a419ecad | 200 | — | 2026-12-04T23:19:17.011Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/eef268e3-181e-4a51-9fbf-0605a419ecad/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 9 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/eef268e3-181e-4a51-9fbf-0605a419ecad | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/lists/cmx9lv4cz0ag6ig98vo0ncr6z/items/cmx9lv5af0ag8ig98b0tlzrar | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/lists/cmx9lv4cz0ag6ig98vo0ncr6z | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/notes/cmx9lv6830agaig98e4ruzjf4 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw/reminders/cmx9lv75o0agcig98pbt9hl7b | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9lv13a0ag4ig981d8f40pw | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 102 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 93 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 90 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 121 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 72 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 78 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 78 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 82 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 80 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 77 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 76 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 503 | — | — | — | 78 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 140 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 134 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 144 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 11 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:19:28.886Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/96e57916-b0e0-4227-af7b-6a0d1ed8753a | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:19:30.698Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:19:30.698Z | false | 5 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9lvmvd0ah9ig98l3x0q6rf/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 15 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lufxg0af1ig98g6qapgc7 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lufxg0af1ig98g6qapgc7 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9lufxg0af1ig98g6qapgc7 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-f2b092a13ce3937de4c8 | 200 | 1 | 2026-12-04T23:19:25.893Z | false | 16 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-f2b092a13ce3937de4c8 | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-f2b092a13ce3937de4c8 | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/admin/users/cmx9lvj5x0004igd8z3dttozp | 200 | — | 2026-12-04T23:19:25.893Z | false | 34 | pass | pass |
| PATCH /api/v1/admin/users/cmx9lvj5x0004igd8z3dttozp | 200 | — | 2026-12-04T23:19:25.893Z | false | 16 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 41 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 14 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:17:33.377Z | false | 15 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:19:33.720Z | false | 15 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 8 | 2026-12-04T23:19:33.729Z | false | 23 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lufxg0af1ig98g6qapgc7 | 200 | 50 | 2026-12-04T23:19:33.801Z | false | 14 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9lufxg0af1ig98g6qapgc7 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9lufxg0af1ig98g6qapgc7 | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:19:34.316Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 4 | 2026-12-04T23:17:26.680Z | false | 16 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:19:36.143Z | false | 19 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9lvr2n0ajkig98u027af9a | 200 | — | 2026-12-04T23:19:36.143Z | false | 30 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lvr2n0ajkig98u027af9a/results | 200 | 0 | 2026-12-04T23:19:36.143Z | false | 38 | pass | pass |
| GET /api/v1/admin/experiments/cmx9lvr2n0ajkig98u027af9a/results | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/experiments/cmx9lvr2n0ajkig98u027af9a/results | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/experiments/cmx9lvr2n0ajkig98u027af9a/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/experiments | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/experiments | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/experiments/cmx9lvr2n0ajkig98u027af9a/events | 202 | — | — | false | 13 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:19:37.987Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/releases?version=0.0.0-audit.probe08533e80b9a0940f | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/releases?version=0.0.0-audit.probe08533e80b9a0940f | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/releases?version=0.0.0-audit.probe08533e80b9a0940f | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/releases/cmx9lvsxu0ajvig98xkcu53uc/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/translations | 200 | 0 | — | false | 21 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/narration | 200 | — | — | false | 24 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 4 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/coverage | 404 | — | — | — | 18 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/story-summary | 404 | — | — | — | 21 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 13 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:17:33.377Z | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 7 | 2026-12-04T23:17:33.738Z | false | 25 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:19:42.788Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/analytics-settings | 503 | — | — | — | 336 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/analytics-settings | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/analytics/events | 202 | — | — | false | 12 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/feedback | 201 | — | 2026-12-04T23:19:43.990Z | false | 13 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/feature-flags | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/feature-flags | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lufxg0af1ig98g6qapgc7&paired=true&online=true | 200 | 1 | 2026-12-04T23:19:44.591Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9lufxg0af1ig98g6qapgc7&paired=true&online=true | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9lufxg0af1ig98g6qapgc7&paired=true&online=true | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h | 200 | — | 2026-12-04T23:19:44.591Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h | 503 | — | — | — | 17 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:19:45.199Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9lvy270akyig98khbpui1l | 200 | — | 2026-12-04T23:19:45.199Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lvpnw0ajbig98z472sd7h | 200 | 1 | 2026-12-04T23:19:45.199Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lvpnw0ajbig98z472sd7h | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9lvpnw0ajbig98z472sd7h | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9lvy270akyig98khbpui1l | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:19:47.020Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:19:47.020Z | false | 16 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 21 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/broadcasts | 200 | 1 | 2026-12-04T23:19:47.020Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/broadcasts | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/broadcasts | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9lvzgr0alcig985884xgvo | 204 | — | — | — | 14 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9lvj620005igd8pkwnjncu | 200 | — | 2026-12-04T23:19:48.230Z | false | 19 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:19:48.230Z | false | 16 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9lvj620005igd8pkwnjncu | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:19:43.990Z | false | 17 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 20 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9lvj670007igd8axfkcwum | 200 | — | 2026-12-04T23:19:25.904Z | false | 16 | pass | pass |
| GET /api/v1/me/devices/cmx9lvpnw0ajbig98z472sd7h/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9lvpnw0ajbig98z472sd7h/log-consents | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/devices/cmx9lvpnw0ajbig98z472sd7h/log-consents | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/me/devices/cmx9lvpnw0ajbig98z472sd7h/log-consents | 201 | — | 2026-12-04T23:19:50.047Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 202 | — | 2026-12-04T23:19:50.671Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 200 | 1 | 2026-12-04T23:19:50.671Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 200 | 1 | 2026-12-04T23:19:50.671Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests/cmx9lw2a70am8ig98wlr68lkz/result | 200 | — | — | false | 14 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests/cmx9lw2a70am8ig98wlr68lkz | 200 | 1 | 2026-12-04T23:19:50.671Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests/cmx9lw2a70am8ig98wlr68lkz | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices/cmx9lvpnw0ajbig98z472sd7h/log-requests/cmx9lw2a70am8ig98wlr68lkz | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; canonical response. |
| DELETE /api/v1/me/devices/cmx9lvpnw0ajbig98z472sd7h/log-consents/cmx9lw1su0am4ig98q1q8dzpi | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 34 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 52 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 13 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 34 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 40 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 435 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 719 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 455 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 11 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:20:02.600Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/status | 200 | — | 2026-12-04T23:20:02.600Z | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/status | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/status | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:20:02.600Z | false | 4 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 4 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; canonical response. |
| PATCH /api/v1/me/devices/cmx9lwbhk0ampig98u9uueng6 | 200 | — | 2026-12-04T23:20:02.600Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/display-settings | 503 | — | — | — | 5 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/display-settings | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| PUT /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/display-settings | 200 | 11 | — | — | 33 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/feed | 200 | 87 | 2026-12-04T23:20:05.055Z | false | 608 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/feed | 503 | — | — | — | 556 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/feed | 503 | — | — | — | 211 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/events | 202 | — | — | — | 87 | pass | pass |
| POST /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:20:07.034Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 15 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/actions | 201 | — | 2026-12-04T23:20:07.639Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/actions | 200 | 1 | 2026-12-04T23:20:07.639Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/actions | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/actions | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/actions/cmx9lwfdj0amxig98npb0lhb2/ack | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/update?version=7.0.0&channel=stable | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/devices/cmx9lwbhk0ampig98u9uueng6/update?version=7.0.0&channel=stable | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 12 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 9 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:12:04.882Z | — | 12 | pass | pass · Unchanged active state. |
| GET /api/v1/s/vbLzqJELdL9P | 302 | — | — | — | 19 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 45 | pass | pass · Selected error-not-configured state; native response. |
| DELETE /api/v1/me/devices/cmx9lwbhk0ampig98u9uueng6 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 325 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 345 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 471 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:18:24.450Z | false | 25 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 19 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 503 | — | — | — | 23 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | false | 26 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:18:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:18:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 9 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 8 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 24 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 74 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 64 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 65 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 27 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 30 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 16 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 14 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 26 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 25 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 28 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T22:58:12.211Z | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 18 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 22 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 6 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 7 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 12 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 10 | pass | pass · Selected error-not-configured state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 11 | pass | pass · Selected error-not-configured state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 10 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 6 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:12:04.144Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-not-configured&lastEventId=0 | 503 | 0 | — | — | 5 | pass | pass · Validated explicit JSON stream error before SSE headers. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
