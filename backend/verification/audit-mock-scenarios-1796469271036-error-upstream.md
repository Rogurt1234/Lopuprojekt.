# Isolated mock backend endpoint audit (mock-scenarios-1796469271036-error-upstream)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 138 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 20 | pass | pass |
| GET /api/v1/health | 200 | 12 | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /health/ready | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 688 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 475 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 107 | pass | pass |
| GET /api/v1/dashboard | 503 | — | — | — | 64 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/dashboard | 503 | — | — | — | 300 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/map/basemap | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/basemap | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 14 | pass | pass |
| GET /api/v1/map/style.json | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/map/style.json | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 10 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 422 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:15:02.897Z | false | 24 | pass | pass |
| GET /api/v1/demo/catalog | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/demo/catalog | 503 | — | — | — | 48 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 424 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:15:16.075Z | false | 38 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:15:18.467Z | false | 140 | pass | pass |
| GET /api/v1/settings/schema | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/settings/schema | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 496 | pass | pass |
| GET /api/v1/screen?layout=desktop | 503 | — | — | — | 462 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=desktop | 503 | — | — | — | 173 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 25 | pass | pass |
| GET /api/v1/screen?layout=portrait | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=portrait | 503 | — | — | — | 50 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 15 | pass | pass |
| GET /api/v1/screen?layout=landscape | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=landscape | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 15 | pass | pass |
| GET /api/v1/screen?layout=mobile | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/screen?layout=mobile | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:15:19.996Z | false | 56 | pass | pass |
| GET /api/v1/i18n/et | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/i18n/et | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/sources | 200 | 21 | — | — | 13 | pass | pass |
| GET /api/v1/news/sources | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/sources | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 10 | pass | pass |
| GET /api/v1/cities | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/i18n?language=en | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 9 | 2026-12-05T11:14:34.489Z | false | 35 | pass | pass |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?limit=20 | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:14:34.489Z | false | 26 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 26 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 52 | pass | pass |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 39 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=today | 503 | — | — | — | 43 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 69 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 36 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 49 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/now-summary | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/now-summary | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/month | 200 | — | — | false | 87 | pass | pass |
| GET /api/v1/electricity/month | 503 | — | — | — | 80 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/month | 503 | — | — | — | 104 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 174 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 503 | — | — | — | 140 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 503 | — | — | — | 158 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/window?hours=3 | 503 | — | — | — | 40 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 52 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/search?q=apple | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/currency | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 10 | pass | pass |
| GET /api/v1/nameday | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/nameday | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories | 200 | 7 | 2026-12-05T11:14:34.489Z | false | 33 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 16 | pass | pass |
| GET /api/v1/news/trending | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/trending | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 3 | 2026-12-05T11:15:22.136Z | false | 133 | pass | pass |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 75 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/search?q=Eesti | 503 | — | — | — | 78 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 10 | pass | pass |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/appliances | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 503 | — | — | — | 51 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 55 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 50 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/stats?period=week | 503 | — | — | — | 66 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 19 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 28 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 16 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 18 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 38 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/departures?stopIds=1627 | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 20 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/transport/vehicles | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/vehicles | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 158 | pass | pass |
| GET /api/v1/calendar/today | 503 | — | — | — | 155 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/today | 503 | — | — | — | 155 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/push/key | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/push/key | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/ferries | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 8 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 7 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 5 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/auth/me | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T11:15:23.811Z | false | 29 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:15:23.865Z | false | 24 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:15:23.889Z | false | 25 | pass | pass |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/client-errors | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:15:23.974Z | false | 35 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/activity?limit=20 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 33 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/preferences | 200 | 21 | 2026-12-05T11:15:24.092Z | false | 37 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 47 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:14:34.489Z | — | 10 | pass | pass |
| GET /api/v1/me/saved | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/saved | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:15:26.283Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:15:26.283Z | — | 7 | pass | pass |
| GET /api/v1/me/alerts | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alerts | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:15:26.440Z | false | 8 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/notifications/cmxabgbqg0001igmcj2ng7xwg | 200 | — | 2026-12-05T11:15:26.440Z | — | 26 | pass | pass |
| DELETE /api/v1/me/alerts/cmxabgbm302g0igp8fwohgbzz | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 13 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 21 | pass | pass |
| GET /api/v1/me/portfolio | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/portfolio | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/portfolio/cmxabgdyd02g2igp8gnw5voc1 | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxabgdyd02g2igp8gnw5voc1 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 62 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 64 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/stops | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 45 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 239 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 197 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today | 503 | — | — | — | 267 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:15:33.101Z | — | 15 | pass | pass |
| GET /api/v1/me/history | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/history | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:11:34.489Z | false | 20 | pass | pass |
| GET /api/v1/me/recommendations | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/recommendations | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:15:34.305Z | — | 17 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:15:34.305Z | — | 7 | pass | pass |
| GET /api/v1/me/news-filters | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/news-filters | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/news-filters/cmxabghsx02g6igp8t7bn5ojj | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/jobs | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/status | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/admin/status | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/status | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 29 | pass | pass |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/dead-letters | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 7 | pass | pass |
| GET /metrics | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:14:59.108Z | true | 84 | pass | pass |
| GET /api/v1/admin/feeds | 503 | — | — | — | 78 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feeds | 503 | — | — | — | 82 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 21 | pass | pass |
| GET /api/v1/layers | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 28 | pass | pass |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 17 | pass | pass |
| GET /api/v1/layers/natural | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/natural | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 20 | pass | pass |
| GET /api/v1/layers/disasters | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/disasters | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 17 | pass | pass |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/wildfires | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 18 | pass | pass |
| GET /api/v1/layers/news-events | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/news-events | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 18 | pass | pass |
| GET /api/v1/layers/conflict | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/conflict | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 17 | pass | pass |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/weather-alerts | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:14:57.116Z | false | 13 | pass | pass |
| GET /api/v1/layers/ships | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/ships | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/cables | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/cables | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/layers/energy | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/energy | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:14:34.489Z | false | 13 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:14:34.000Z | false | 19 | pass | pass |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/interconnectors | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:14:34.000Z | false | 16 | pass | pass |
| GET /api/v1/baltic/grid | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/grid | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 66 | pass | pass |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/incidents | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/ships | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/baltic/ships | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:14:34.489Z | false | 69 | pass | pass |
| GET /api/v1/countries/FI | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/FI | 503 | — | — | — | 87 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T11:14:59.108Z | false | 55 | pass | pass |
| GET /api/v1/countries/EE | 503 | — | — | — | 54 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/EE | 503 | — | — | — | 96 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:14:34.489Z | false | 29 | pass | pass |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/countries/UA/timeline | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | false | 19 | pass | pass |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/central-banks | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/transport/status | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/status | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=departures | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:15:00.000Z | false | 17 | pass | pass |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nowcast | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:14:57.408Z | false | 23 | pass | pass |
| GET /api/v1/weather/nature | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/nature | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 11 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/calendar/holidays?language=en | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T16:00:00.000Z | false | 23 | pass | pass |
| GET /api/v1/signals/commodities | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/commodities | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 10 | pass | pass |
| GET /api/v1/signals/euribor | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/euribor | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?index=sp500 | 503 | — | — | — | 38 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?index=omxt | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 19 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=ee | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/signals/macro?region=eu | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/weather/radar | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796469000/0/0/0.png | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:15:37.756Z | — | 19 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:15:37.756Z | false | 6 | pass | pass |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/alert-rules | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:15:37.756Z | — | 16 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxabgkgs02gwigp8ggct8dwo | 200 | — | 2026-12-05T11:15:37.756Z | — | 70 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:15:39.121Z | false | 10 | pass | pass |
| GET /api/v1/me/notifications | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/notifications | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/notifications/cmxabglip0003igmcxp34c34r/read | 200 | — | 2026-12-05T11:15:39.121Z | — | 35 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:15:39.121Z | false | 41 | pass | pass · Replay strictly after Last-Event-ID 10 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 17 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:15:40.789Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxabgmt002gyigp8d9wan6ac | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:15:41.997Z | — | 46 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/integrations | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/indoor | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/automations | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/savings | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:15:43.844Z | false | 66 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:15:44.432Z | false | 43 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/dc9fc583-6273-4e7a-95e3-7fc38d7379f9 | 200 | 0 | 2026-12-05T11:15:44.421Z | false | 11 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/dc9fc583-6273-4e7a-95e3-7fc38d7379f9 | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/shelly/dc9fc583-6273-4e7a-95e3-7fc38d7379f9 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/integrations/actions/cb973c33-c2b9-469b-920e-b4610249a771 | 200 | — | 2026-12-05T11:15:43.844Z | false | 8 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/cb973c33-c2b9-469b-920e-b4610249a771 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/integrations/actions/cb973c33-c2b9-469b-920e-b4610249a771 | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 30 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/dc9fc583-6273-4e7a-95e3-7fc38d7379f9/switch | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/home | 200 | — | 2026-12-05T11:15:44.421Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/home | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/home | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/automations/audit-missing/override | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:15:49.867Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/home-commands/claim | 200 | — | — | false | 26 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxabgnql02gzigp8ep4pvh9f/home-commands/audit-missing/result | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/dc9fc583-6273-4e7a-95e3-7fc38d7379f9 | 204 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:15:52.902Z | false | 22 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:15:52.902Z | false | 8 | pass | pass |
| GET /api/v1/me/households | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/households | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i | 200 | 0 | 2026-12-05T11:15:52.902Z | false | 18 | pass | pass |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i | 200 | — | 2026-12-05T11:15:52.902Z | false | 36 | pass | pass |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/space | 200 | — | 2026-12-05T11:15:52.902Z | false | 10 | pass | pass |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/space | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/space | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/invites | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/invites | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/invites | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/invites | 202 | — | 2026-12-05T11:15:54.115Z | false | 21 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/lists | 201 | — | 2026-12-05T11:15:57.144Z | false | 42 | pass | pass |
| PATCH /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/lists/cmxabgzfb02h3igp88v74w1rt | 200 | — | 2026-12-05T11:15:57.144Z | false | 39 | pass | pass |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/lists/cmxabgzfb02h3igp88v74w1rt/items | 201 | — | 2026-12-05T11:15:58.355Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/lists/cmxabgzfb02h3igp88v74w1rt/items/cmxabh0cz02h5igp8ucz553qm | 200 | — | 2026-12-05T11:15:58.355Z | false | 41 | pass | pass |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/notes | 201 | — | 2026-12-05T11:15:59.565Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/notes/cmxabh1al02h7igp838fpr8hw | 200 | — | 2026-12-05T11:15:59.565Z | false | 40 | pass | pass |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/reminders | 201 | — | 2026-12-05T11:16:00.780Z | false | 47 | pass | pass |
| PATCH /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/reminders/cmxabh28c02h9igp8yvn0oa3t | 200 | — | 2026-12-05T11:16:00.780Z | false | 41 | pass | pass |
| POST /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:16:02.592Z | — | 23 | pass | pass |
| PUT /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/devices/cmxabh3mn02haigp8373d49ro | 200 | — | 2026-12-05T11:15:52.902Z | false | 45 | pass | pass |
| GET /api/v1/devices/cmxabh3mn02haigp8373d49ro/household | 200 | — | 2026-12-05T11:16:00.780Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmxabh3mn02haigp8373d49ro/household | 503 | — | — | — | 32 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabh3mn02haigp8373d49ro/household | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmxabh3mn02haigp8373d49ro/agenda | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/devices/cmxabh3mn02haigp8373d49ro/agenda | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabh3mn02haigp8373d49ro/agenda | 503 | — | — | — | 23 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabh3mn02haigp8373d49ro/household/actions | 200 | — | — | false | 53 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/devices/cmxabh3mn02haigp8373d49ro | 204 | — | — | — | 42 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/parcels/carriers | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/parcels | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/parcels | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:16:06.231Z | false | 41 | pass | pass |
| DELETE /api/v1/me/parcels/a3780b1d-e5a3-4d53-b901-02e8099d4552 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/calendars/connections | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/agenda | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:16:07.442Z | false | 86 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/calendars/connections/dcdcba40-762f-4be3-9a8f-48548ad89ce8 | 200 | — | 2026-12-05T11:16:07.442Z | false | 33 | pass | pass |
| POST /api/v1/me/calendars/connections/dcdcba40-762f-4be3-9a8f-48548ad89ce8/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 14 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/dcdcba40-762f-4be3-9a8f-48548ad89ce8 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/lists/cmxabgzfb02h3igp88v74w1rt/items/cmxabh0cz02h5igp8ucz553qm | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/lists/cmxabgzfb02h3igp88v74w1rt | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/notes/cmxabh1al02h7igp838fpr8hw | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i/reminders/cmxabh28c02h9igp8yvn0oa3t | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmxabgw5i02h1igp8eq6ccr2i | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 53 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 503 | — | — | — | 62 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 70 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 85 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 503 | — | — | — | 85 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 59 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 62 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 55 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 65 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 503 | — | — | — | 58 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 71 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 503 | — | — | — | 71 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/forecast | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/admin-access | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/admin-access | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T11:16:07.433Z | false | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/admin/analytics | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 42 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/email-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/email-settings | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-settings | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:16:18.923Z | false | 36 | pass | pass |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/73948728-7d06-43f9-9a20-857a28404e08 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:16:20.744Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:16:20.744Z | false | 6 | pass | pass |
| GET /api/v1/me/feedback | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/feedback | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/admin/feedback/cmxabhhmw02i6igp8k6dehvmd/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:14:58.982Z | false | 24 | pass | pass |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifier-examples | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabg39x02fpigp8hds1g7po | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabg39x02fpigp8hds1g7po | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabg39x02fpigp8hds1g7po | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-bc218dc1e34252118aff | 200 | 1 | 2026-12-05T11:16:15.930Z | false | 33 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-bc218dc1e34252118aff | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-bc218dc1e34252118aff | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/users/cmxabhdx60004igmcfqvw3gmw | 200 | — | 2026-12-05T11:16:15.930Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmxabhdx60004igmcfqvw3gmw | 200 | — | 2026-12-05T11:16:15.930Z | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 32 | pass | pass |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-sources | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:14:57.829Z | false | 58 | pass | pass |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality | 503 | — | — | — | 46 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:14:57.823Z | false | 25 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/data-quality/alerts | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 30 | pass | pass |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-catalog | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:16:23.769Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:16:23.782Z | false | 28 | pass | pass |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 57 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/job-requests | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmxabg39x02fpigp8hds1g7po | 200 | 50 | 2026-12-05T11:16:23.917Z | false | 34 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxabg39x02fpigp8hds1g7po | 503 | — | — | — | 26 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmxabg39x02fpigp8hds1g7po | 503 | — | — | — | 37 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:16:24.370Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:14:59.032Z | false | 17 | pass | pass |
| GET /api/v1/admin/experiments | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:16:26.192Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxabhlu802khigp8zvf4rf9z | 200 | — | 2026-12-05T11:16:26.192Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmxabhlu802khigp8zvf4rf9z/results | 200 | 0 | 2026-12-05T11:16:26.192Z | false | 30 | pass | pass |
| GET /api/v1/admin/experiments/cmxabhlu802khigp8zvf4rf9z/results | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/experiments/cmxabhlu802khigp8zvf4rf9z/results | 503 | — | — | — | 19 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 31 | pass | pass |
| GET /api/v1/me/experiments | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/experiments | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/experiments/cmxabhlu802khigp8zvf4rf9z/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/experiments | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/experiments | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/experiments | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/experiments/cmxabhlu802khigp8zvf4rf9z/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:16:28.040Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/releases?version=0.0.0-audit.probea9051b8eae0aa4e2 | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/releases?version=0.0.0-audit.probea9051b8eae0aa4e2 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/releases?version=0.0.0-audit.probea9051b8eae0aa4e2 | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/releases/cmxabhnpn02ksigp8ja0a1i13/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/translations | 200 | 0 | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/narration | 200 | — | — | false | 26 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/coverage | 404 | — | — | — | 19 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/coverage-regions | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/story-summary | 404 | — | — | — | 19 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 15 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/reference/official-sources | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 22 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/status | 503 | — | — | — | 24 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 39 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 503 | — | — | — | 30 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T11:16:32.851Z | false | 16 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/analytics-settings | 200 | — | — | false | 318 | pass | pass |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/analytics-settings | 503 | — | — | — | 56 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/analytics-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/feedback | 201 | — | 2026-12-05T11:16:34.062Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/feature-flags | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/feature-flags | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxabg39x02fpigp8hds1g7po&paired=true&online=true | 200 | 1 | 2026-12-05T11:16:34.667Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxabg39x02fpigp8hds1g7po&paired=true&online=true | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices?ownerId=cmxabg39x02fpigp8hds1g7po&paired=true&online=true | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7 | 200 | — | 2026-12-05T11:16:34.667Z | false | 44 | pass | pass |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7 | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7 | 503 | — | — | — | 20 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T11:16:35.273Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxabhsuh02lvigp8z6bvnp2e | 200 | — | 2026-12-05T11:16:35.273Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxabhkfm02k8igp8af6f40p7 | 200 | 1 | 2026-12-05T11:16:35.273Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxabhkfm02k8igp8af6f40p7 | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxabhkfm02k8igp8af6f40p7 | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmxabhsuh02lvigp8z6bvnp2e | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T11:16:37.088Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T11:16:37.088Z | false | 33 | pass | pass |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/broadcasts | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/broadcasts | 200 | 1 | 2026-12-05T11:16:37.088Z | false | 42 | pass | pass |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/broadcasts | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/broadcasts | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmxabhu8w02m9igp81lpcga4y | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxabhdxc0005igmc2etvpj62 | 200 | — | 2026-12-05T11:16:38.296Z | false | 22 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T11:16:38.296Z | false | 22 | pass | pass |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 43 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/curated-stories | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmxabhdxc0005igmc2etvpj62 | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T11:16:34.062Z | false | 68 | pass | pass |
| GET /api/v1/admin/feedback | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/feedback | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/admin/feedback/cmxabhdxn0007igmcdz4x8wjf | 200 | — | 2026-12-05T11:16:15.948Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmxabhkfm02k8igp8af6f40p7/log-consents | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmxabhkfm02k8igp8af6f40p7/log-consents | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices/cmxabhkfm02k8igp8af6f40p7/log-consents | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/devices/cmxabhkfm02k8igp8af6f40p7/log-consents | 201 | — | 2026-12-05T11:16:40.111Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 202 | — | 2026-12-05T11:16:40.723Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 200 | 1 | 2026-12-05T11:16:40.723Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 200 | 1 | 2026-12-05T11:16:40.723Z | false | 26 | pass | pass |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/log-requests | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabhkfm02k8igp8af6f40p7/log-requests/cmxabhx1v02n5igp8g9p066aw/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests/cmxabhx1v02n5igp8g9p066aw | 200 | 1 | 2026-12-05T11:16:40.723Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests/cmxabhx1v02n5igp8g9p066aw | 503 | — | — | — | 29 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices/cmxabhkfm02k8igp8af6f40p7/log-requests/cmxabhx1v02n5igp8g9p066aw | 503 | — | — | — | 33 | pass | pass · Selected error-upstream state; canonical response. |
| DELETE /api/v1/me/devices/cmxabhkfm02k8igp8af6f40p7/log-consents/cmxabhwku02n1igp8to3q6bce | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 1 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/public/intro | 200 | 3 | 2026-12-05T11:16:41.989Z | false | 3 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/admin-mode | 200 | — | 2026-12-05T11:16:42.004Z | false | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/onboarding/questions | 200 | — | 2026-12-05T11:16:43.226Z | false | 18 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T11:16:43.777Z | false | 49 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T11:16:43.777Z | false | 51 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/loan | 200 | — | 2026-12-05T11:16:44.429Z | false | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/loan | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 26 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 27 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 20 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/stats/onboarding | 200 | — | 2026-12-05T11:16:45.735Z | false | 31 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 27 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 13 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/stats/usage | 200 | 1 | 2026-12-05T11:16:45.812Z | false | 34 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/stats/devices | 200 | — | 2026-12-05T11:16:45.858Z | false | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 28 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/stats/system | 200 | 36 | 2026-12-05T11:16:45.916Z | false | 20 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 268 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 7 | 2026-12-05T11:14:59.108Z | false | 30 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events | 503 | — | — | — | 21 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmxabfnka005tigp8vtoejymh/briefing?language=et | 200 | 5 | — | false | 35 | pass | pass |
| GET /api/v1/events/cmxabfnka005tigp8vtoejymh/briefing?language=et | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmxabfnka005tigp8vtoejymh/briefing?language=et | 503 | — | — | — | 18 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/events/cmxabfnka005tigp8vtoejymh/briefing?language=en | 200 | 5 | — | false | 16 | pass | pass |
| GET /api/v1/events/cmxabfnka005tigp8vtoejymh/briefing?language=en | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/events/cmxabfnka005tigp8vtoejymh/briefing?language=en | 503 | — | — | — | 16 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T16:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 192 | 2026-12-04T16:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T16:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T16:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T16:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 27 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 141 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 115 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 81 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 35 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 39 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 503 | — | — | — | 63 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 4 | — | false | 21 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 45 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/movers?universe=us | 503 | — | — | — | 35 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T10:54:34.489Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 28 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/news | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/AAPL/profile | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 71 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 11 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 13 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T11:14:55.324Z | false | 19 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 20 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:14:55.329Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=error-upstream&lastEventId=0 | 503 | 0 | — | — | 7 | pass | pass · Validated explicit JSON stream error before SSE headers. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass |
| GET /api/v1/catalog/features | 503 | — | — | — | 25 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/features | 503 | — | — | — | 83 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 17 | pass | pass |
| GET /api/v1/catalog/news | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/news | 503 | — | — | — | 12 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/energy | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/energy | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/markets/presets | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/catalog/map | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/presets | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 14 | pass | pass |
| GET /api/v1/chokepoints | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/chokepoints | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/onboarding | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 28 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/energy-settings | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 118 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 126 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/monthly-estimate | 503 | — | — | — | 113 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/electricity/tariffs | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 19 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 18 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:16:56.887Z | — | 20 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T11:16:58.712Z | false | 29 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T11:16:58.726Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/images | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/images/360c5e77-ae39-4dbe-bd8c-ee7950059bf3 | 200 | — | 2026-12-05T11:16:59.304Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/360c5e77-ae39-4dbe-bd8c-ee7950059bf3/url | 200 | — | 2026-12-05T11:16:59.304Z | false | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=360c5e77-ae39-4dbe-bd8c-ee7950059bf3&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=360c5e77-ae39-4dbe-bd8c-ee7950059bf3&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T11:16:59.304Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=360c5e77-ae39-4dbe-bd8c-ee7950059bf3&token=[redacted]&w=64&fit=inside&format=webp | 503 | — | — | — | 14 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/img/info?assetId=360c5e77-ae39-4dbe-bd8c-ee7950059bf3&token=[redacted]&w=64&fit=inside&format=webp | 503 | — | — | — | 15 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/me/images/360c5e77-ae39-4dbe-bd8c-ee7950059bf3/url | 200 | — | 2026-12-05T11:16:59.304Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=360c5e77-ae39-4dbe-bd8c-ee7950059bf3&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/images | 200 | 1 | 2026-12-05T11:17:00.546Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/images | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/images | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabi9iu02okigp8s457p6qx/images/360c5e77-ae39-4dbe-bd8c-ee7950059bf3/url | 200 | — | 2026-12-05T11:16:59.304Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/360c5e77-ae39-4dbe-bd8c-ee7950059bf3 | 204 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:17:02.325Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/status | 200 | — | 2026-12-05T11:16:56.887Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/status | 503 | — | — | — | 10 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/status | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T11:16:56.887Z | false | 6 | pass | pass |
| GET /api/v1/me/devices | 503 | — | — | — | 4 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/me/devices | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; canonical response. |
| PATCH /api/v1/me/devices/cmxabi9iu02okigp8s457p6qx | 200 | — | 2026-12-05T11:16:56.887Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/display-settings | 503 | — | — | — | 5 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/display-settings | 503 | — | — | — | 8 | pass | pass · Selected error-upstream state; canonical response. |
| PUT /api/v1/devices/cmxabi9iu02okigp8s457p6qx/display-settings | 200 | 11 | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/feed | 200 | 86 | 2026-12-05T11:17:03.559Z | false | 655 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/feed | 503 | — | — | — | 586 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/feed | 503 | — | — | — | 291 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabi9iu02okigp8s457p6qx/events | 202 | — | — | — | 91 | pass | pass |
| POST /api/v1/devices/cmxabi9iu02okigp8s457p6qx/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T11:17:05.702Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices | 503 | — | — | — | 31 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/devices | 503 | — | — | — | 34 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabi9iu02okigp8s457p6qx/actions | 201 | — | 2026-12-05T11:17:06.304Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/actions | 200 | 1 | 2026-12-05T11:17:06.304Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/actions | 503 | — | — | — | 7 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/actions | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/devices/cmxabi9iu02okigp8s457p6qx/actions/cmxabigsg02ouigp859jl1mse/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/update?version=7.0.0&channel=stable | 503 | — | — | — | 6 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/devices/cmxabi9iu02okigp8s457p6qx/update?version=7.0.0&channel=stable | 503 | — | — | — | 9 | pass | pass · Selected error-upstream state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T11:14:57.105Z | false | 13 | pass | pass |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 22 | pass | pass · Selected error-upstream state; native response. |
| GET /api/v1/admin/device-releases | 503 | — | — | — | 17 | pass | pass · Selected error-upstream state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T11:14:57.105Z | — | 19 | pass | pass · Unchanged active state. |
| GET /api/v1/s/zevPMD1uUhhQ | 302 | — | — | — | 30 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 42 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 40 | pass | pass · Selected error-upstream state; native response. |
| DELETE /api/v1/me/devices/cmxabi9iu02okigp8s457p6qx | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 304 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 324 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |

Passed 914/914. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
