# Isolated mock backend endpoint audit (mock-scenarios-1796469119169-error-upstream)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 73 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 12 | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /health/ready | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 372 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 58 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 41 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 119 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 323 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:12:24.758Z | false | 15 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 298 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:12:19.828Z | false | 25 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:12:35.922Z | false | 96 | pass | pass |
| GET /api/v1/settings/schema | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/settings/schema | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 231 | pass | pass |
| GET /api/v1/screen?layout=desktop | 503 | — | — | — | 182 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=desktop | 503 | — | — | — | 59 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/screen?layout=portrait | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=portrait | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/screen?layout=landscape | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=landscape | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/screen?layout=mobile | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=mobile | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:12:36.610Z | false | 25 | pass | pass |
| GET /api/v1/i18n/et | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/i18n/et | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/sources | 200 | 21 | — | — | 7 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/i18n?language=en | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 9 | 2026-12-05T11:12:02.957Z | false | 15 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:12:02.957Z | false | 14 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 12 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 21 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/now-summary | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/now-summary | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/month | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/electricity/month | 503 | — | — | — | 43 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/month | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 83 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 503 | — | — | — | 66 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 503 | — | — | — | 69 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 34 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories | 200 | 7 | 2026-12-05T11:12:02.957Z | false | 17 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 8 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 3 | 2026-12-05T11:12:37.602Z | false | 57 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 39 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 43 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 17 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopIds=1627 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/transport/vehicles | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/vehicles | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 330 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 355 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 547 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/ferries | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T11:12:39.398Z | false | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:12:39.425Z | false | 18 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:12:39.460Z | false | 32 | pass | pass |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 58 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:12:39.632Z | false | 77 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 17 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/preferences | 200 | 21 | 2026-12-05T11:12:39.731Z | false | 32 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:12:02.957Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:12:41.856Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:12:41.856Z | — | 6 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:12:41.998Z | false | 10 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/notifications/cmxabcsum0001igx43xa6lmn4 | 200 | — | 2026-12-05T11:12:41.998Z | — | 26 | pass | pass |
| DELETE /api/v1/me/alerts/cmxabcsqo02g0igecxupw0uta | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/portfolio/cmxabcv2r02g2igec4ba7udo7 | 200 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxabcv2r02g2igec4ba7udo7 | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 53 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 59 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 217 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 104 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 162 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:12:48.563Z | — | 12 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:09:02.957Z | false | 14 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:12:49.786Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:12:49.786Z | — | 10 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/news-filters/cmxabcyux02g6igecnfunrezg | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/status | 200 | 0 | — | false | 37 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 28 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 6 | pass | pass |
| GET /metrics | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:12:22.560Z | true | 52 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 80 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 19 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 20 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 12 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 13 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 14 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 16 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 14 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:12:21.166Z | false | 14 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:12:02.957Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:12:02.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:12:02.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 20 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:12:02.957Z | false | 62 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 114 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T11:12:22.560Z | false | 60 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 51 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 119 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:12:02.957Z | false | 29 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 40 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | false | 22 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 15 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:12:21.351Z | false | 24 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 12 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/holidays?language=en | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T16:00:00.000Z | false | 27 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 11 | pass | pass |
| GET /api/v1/signals/euribor | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/euribor | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 37 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?index=sp500 | 503 | — | — | — | 42 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?index=omxt | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 20 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 22 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796469000/0/0/0.png | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:12:53.159Z | — | 26 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:12:53.159Z | false | 10 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:12:53.159Z | — | 19 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxabd1gn02gwigec2sbyia5b | 200 | — | 2026-12-05T11:12:53.159Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:12:54.403Z | false | 7 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/notifications/cmxabd2f70003igx4gjpm95oi/read | 200 | — | 2026-12-05T11:12:54.403Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:12:54.403Z | false | 31 | pass | pass · Replay strictly after Last-Event-ID 10 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 30 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:12:56.173Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxabd3sc02gyigecix6qy7t5 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:12:57.377Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:12:59.207Z | false | 50 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:12:59.809Z | false | 81 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5303a233-d916-41ac-badc-77c51e4b5386 | 200 | 0 | 2026-12-05T11:12:59.799Z | false | 9 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/5303a233-d916-41ac-badc-77c51e4b5386 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly/5303a233-d916-41ac-badc-77c51e4b5386 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/actions/e4b2304e-d0bd-48cd-9f06-f5a4d46fa13c | 200 | — | 2026-12-05T11:12:59.207Z | false | 6 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/e4b2304e-d0bd-48cd-9f06-f5a4d46fa13c | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/actions/e4b2304e-d0bd-48cd-9f06-f5a4d46fa13c | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5303a233-d916-41ac-badc-77c51e4b5386/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/home | 200 | — | 2026-12-05T11:12:59.799Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/home | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/home | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:13:05.235Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/home-commands/claim | 200 | — | — | false | 24 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxabd4pt02gzigec3gpxvdhs/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5303a233-d916-41ac-badc-77c51e4b5386 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:13:08.262Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:13:08.262Z | false | 8 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8 | 200 | 0 | 2026-12-05T11:13:08.262Z | false | 10 | pass | pass |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/households/cmxabdd4502h1igecp10kcok8 | 200 | — | 2026-12-05T11:13:08.262Z | false | 34 | pass | pass |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8/space | 200 | — | 2026-12-05T11:13:08.262Z | false | 16 | pass | pass |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8/space | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8/space | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8/invites | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8/invites | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmxabdd4502h1igecp10kcok8/invites | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/invites | 202 | — | 2026-12-05T11:13:09.465Z | false | 18 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/invites/missing | 204 | — | — | — | 19 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/lists | 201 | — | 2026-12-05T11:13:12.496Z | false | 53 | pass | pass |
| PATCH /api/v1/households/cmxabdd4502h1igecp10kcok8/lists/cmxabdgdr02h3igecwp8xihdu | 200 | — | 2026-12-05T11:13:12.496Z | false | 32 | pass | pass |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/lists/cmxabdgdr02h3igecwp8xihdu/items | 201 | — | 2026-12-05T11:13:13.689Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmxabdd4502h1igecp10kcok8/lists/cmxabdgdr02h3igecwp8xihdu/items/cmxabdhax02h5igecvrn1rgx5 | 200 | — | 2026-12-05T11:13:13.689Z | false | 43 | pass | pass |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/notes | 201 | — | 2026-12-05T11:13:14.901Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmxabdd4502h1igecp10kcok8/notes/cmxabdi8k02h7igec2tuw9ua5 | 200 | — | 2026-12-05T11:13:14.901Z | false | 36 | pass | pass |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/reminders | 201 | — | 2026-12-05T11:13:16.116Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmxabdd4502h1igecp10kcok8/reminders/cmxabdj6c02h9igec9jglu9uw | 200 | — | 2026-12-05T11:13:16.116Z | false | 33 | pass | pass |
| POST /api/v1/households/cmxabdd4502h1igecp10kcok8/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:13:17.922Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmxabdd4502h1igecp10kcok8/devices/cmxabdkki02haigec2o9wcvsm | 200 | — | 2026-12-05T11:13:08.262Z | false | 43 | pass | pass |
| GET /api/v1/devices/cmxabdkki02haigec2o9wcvsm/household | 200 | — | 2026-12-05T11:13:16.116Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxabdkki02haigec2o9wcvsm/household | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabdkki02haigec2o9wcvsm/household | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmxabdkki02haigec2o9wcvsm/agenda | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmxabdkki02haigec2o9wcvsm/agenda | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabdkki02haigec2o9wcvsm/agenda | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabdkki02haigec2o9wcvsm/household/actions | 200 | — | — | false | 50 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/devices/cmxabdkki02haigec2o9wcvsm | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:13:21.586Z | false | 42 | pass | pass |
| DELETE /api/v1/me/parcels/2b2f0c80-610a-4d50-8a94-546337339c36 | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:13:22.805Z | false | 91 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 58 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/calendars/connections/886402ff-c23b-45a3-9f0c-07f190b1872e | 200 | — | 2026-12-05T11:13:22.805Z | false | 40 | pass | pass |
| POST /api/v1/me/calendars/connections/886402ff-c23b-45a3-9f0c-07f190b1872e/events | 503 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 19 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 10 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 19 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/886402ff-c23b-45a3-9f0c-07f190b1872e | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/lists/cmxabdgdr02h3igecwp8xihdu/items/cmxabdhax02h5igecvrn1rgx5 | 204 | — | — | — | 35 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/lists/cmxabdgdr02h3igecwp8xihdu | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/notes/cmxabdi8k02h7igec2tuw9ua5 | 204 | — | — | — | 38 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8/reminders/cmxabdj6c02h9igec9jglu9uw | 204 | — | — | — | 36 | pass | pass |
| DELETE /api/v1/households/cmxabdd4502h1igecp10kcok8 | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 93 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 62 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 65 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 63 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 71 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 61 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 66 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 57 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 60 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 117 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 93 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 84 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 7 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T11:13:22.792Z | false | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 32 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 45 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 7 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 22 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:13:34.394Z | false | 53 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/8de5849a-1137-402f-923e-63858706bd11 | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:13:36.199Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:13:36.199Z | false | 8 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/admin/feedback/cmxabdyo602i6igec2z3prqbm/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:12:22.455Z | false | 23 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabcm8s02fpigeckeolyoi3 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabcm8s02fpigeckeolyoi3 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabcm8s02fpigeckeolyoi3 | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-be0474813be20f5c3baa | 200 | 1 | 2026-12-05T11:13:31.405Z | false | 30 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-be0474813be20f5c3baa | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-be0474813be20f5c3baa | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/users/cmxabduz10004igx4qn58exsb | 200 | — | 2026-12-05T11:13:31.405Z | false | 29 | pass | pass |
| PATCH /api/v1/admin/users/cmxabduz10004igx4qn58exsb | 200 | — | 2026-12-05T11:13:31.405Z | false | 25 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 31 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 42 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:12:21.661Z | false | 64 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:12:21.657Z | false | 26 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 32 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:13:39.236Z | false | 30 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:13:39.256Z | false | 92 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmxabcm8s02fpigeckeolyoi3 | 200 | 50 | 2026-12-05T11:13:39.425Z | false | 35 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxabcm8s02fpigeckeolyoi3 | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmxabcm8s02fpigeckeolyoi3 | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:13:39.831Z | — | 30 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:12:22.490Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:13:41.673Z | false | 25 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxabe2w902khigec82pouyfh | 200 | — | 2026-12-05T11:13:41.673Z | false | 29 | pass | pass |
| GET /api/v1/admin/experiments/cmxabe2w902khigec82pouyfh/results | 200 | 0 | 2026-12-05T11:13:41.673Z | false | 47 | pass | pass |
| GET /api/v1/admin/experiments/cmxabe2w902khigec82pouyfh/results | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments/cmxabe2w902khigec82pouyfh/results | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 31 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/experiments/cmxabe2w902khigec82pouyfh/events | 202 | — | — | false | 15 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/experiments | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/experiments | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/experiments | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/experiments/cmxabe2w902khigec82pouyfh/events | 202 | — | — | false | 20 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:13:43.533Z | false | 28 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/releases?version=0.0.0-audit.probe1e1429ac83ec9de0 | 200 | 0 | — | false | 40 | pass | pass |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/releases?version=0.0.0-audit.probe1e1429ac83ec9de0 | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/releases?version=0.0.0-audit.probe1e1429ac83ec9de0 | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/releases/cmxabe4rh02ksigec5z09as6j/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/translations | 200 | 0 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 19 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/narration | 200 | — | — | false | 30 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 6 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/coverage | 404 | — | — | — | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 8 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 429 | — | — | — | 4 | pass | FAIL · Selected error-upstream state; native response. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 429 | — | — | — | 6 | pass | FAIL · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/story-summary | 404 | — | — | — | 21 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 429 | — | — | — | 3 | pass | FAIL · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/reference/official-sources | 429 | — | — | — | 3 | FAIL | FAIL · Selected error-upstream state; native response. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/reference/official-sources | 429 | — | — | — | 5 | FAIL | FAIL · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/status | 429 | — | — | — | 9 | pass | FAIL · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/classifiers/status | 429 | — | — | — | 24 | FAIL | FAIL · Selected error-upstream state; native response. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/classifiers/status | 429 | — | — | — | 10 | FAIL | FAIL · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 429 | — | — | — | 15 | pass | FAIL · Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 429 | — | — | — | 16 | FAIL | FAIL · Selected error-upstream state; native response. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 429 | — | — | — | 9 | FAIL | FAIL · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 429 | — | — | — | 9 | pass | FAIL · Audited evaluation only; never activates a classifier or sends a notification. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/analytics-settings | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/analytics-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/feedback | 201 | — | 2026-12-05T11:13:49.518Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/feature-flags | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabe1h202k8igecff81kbi4/feature-flags | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabe1h202k8igecff81kbi4/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxabcm8s02fpigeckeolyoi3&paired=true&online=true | 429 | — | — | — | 9 | pass | FAIL · Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/devices?ownerId=cmxabcm8s02fpigeckeolyoi3&paired=true&online=true | 429 | — | — | — | 13 | FAIL | FAIL · Selected error-upstream state; native response. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/devices?ownerId=cmxabcm8s02fpigeckeolyoi3&paired=true&online=true | 429 | — | — | — | 10 | FAIL | FAIL · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/devices/cmxabe1h202k8igecff81kbi4 | 429 | — | — | — | 15 | pass | FAIL · Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/devices/cmxabe1h202k8igecff81kbi4 | 429 | — | — | — | 15 | FAIL | FAIL · Selected error-upstream state; native response. Unexpected server error: RATE_LIMITED. |
| GET /api/v1/admin/devices/cmxabe1h202k8igecff81kbi4 | 429 | — | — | — | 10 | FAIL | FAIL · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/feature-flags | 429 | — | — | — | 8 | pass | FAIL · Unexpected server error: RATE_LIMITED. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 651/671. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
