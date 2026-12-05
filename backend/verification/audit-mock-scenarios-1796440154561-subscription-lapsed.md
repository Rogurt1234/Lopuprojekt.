# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-subscription-lapsed)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 59 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 14 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 190 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 188 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:52:50.552Z | false | 312 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 13 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:52:50.708Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 370 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:52:41.472Z | false | 15 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:52:41.472Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:52:41.472Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:52:35.942Z | false | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:52:35.942Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:52:35.942Z | false | 20 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 30 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:50:25.598Z | false | 42 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 10 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:52:51.580Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:52:51.596Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:52:51.618Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:52:24.582Z | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:52:24.582Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:52:24.582Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:52:24.582Z | false | 11 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:52:24.582Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:52:24.582Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 12 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 32 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 29 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 40 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 26 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 32 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 24 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:52:51.998Z | false | 27 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:52:20.680Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:52:52.042Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:52:16.987Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:52:16.987Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:52:16.987Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:52:24.582Z | false | 23 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:52:24.582Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:52:24.582Z | false | 31 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 10 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:52:52.215Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:52:52.252Z | false | 79 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:52:52.315Z | false | 64 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:52:52.398Z | false | 73 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:52:52.468Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:52:19.480Z | false | 33 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:52:52.680Z | false | 34 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:52:52.757Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:52:37.660Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:52:19.431Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 363 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 338 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 385 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:52:53.898Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 444 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 334 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:52:54.864Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:52:55.126Z | false | 28 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:52:55.167Z | false | 25 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:52:55.213Z | false | 43 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:52:55.248Z | false | 34 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:52:55.273Z | false | 24 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:52:55.284Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:52:55.296Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:52:55.336Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 54 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:52:24.582Z | — | 7 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:52:24.582Z | — | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:52:24.582Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:52:57.557Z | — | 23 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:52:57.557Z | — | 4 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:52:57.557Z | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:52:57.557Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:52:57.737Z | false | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:52:57.737Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:52:57.737Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9vnamh0001ig080lptkd7v | 200 | — | 2026-12-05T03:52:57.737Z | — | 33 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vnahh0qghigbsnbftucce | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:53:00.652Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9vnctw0qgjigbsjugzh3na | 200 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vnctw0qgjigbsjugzh3na | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:53:02.463Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 353 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 35 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 67 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 52 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:53:03.648Z | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:53:03.648Z | — | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:53:03.648Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:52:16.987Z | false | 16 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:52:16.987Z | false | 16 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:52:16.987Z | false | 18 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 84 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:53:04.855Z | — | 87 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:53:04.855Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:53:04.855Z | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:53:04.855Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9vng460qgnigbs989dcnfz | 204 | — | — | — | 50 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 18 | 2026-12-05T03:51:37.339Z | — | 93 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 18 | 2026-12-05T03:51:37.339Z | — | 326 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/jobs | 200 | 18 | 2026-12-05T03:51:37.339Z | false | 329 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/status | 200 | 18 | 2026-12-05T03:51:37.339Z | false | 112 | pass | pass |
| GET /api/v1/admin/status | 200 | 18 | 2026-12-05T03:51:37.339Z | false | 252 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/status | 200 | 18 | 2026-12-05T03:51:37.339Z | false | 188 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 253 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 179 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:53:07.343Z | false | 104 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 123 | pass | pass |
| GET /metrics | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:52:38.511Z | true | 72 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:52:38.511Z | true | 180 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:52:38.511Z | true | 120 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 67 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:53:07.936Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 8 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 8 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 8 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:52:37.456Z | false | 6 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:52:37.456Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:52:37.456Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 5 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:52:36.239Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:52:36.239Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:52:36.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:52:36.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:52:36.000Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:52:36.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:52:36.000Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:52:36.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:52:36.239Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:52:36.239Z | false | 34 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:52:36.239Z | false | 80 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:52:36.239Z | false | 56 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:52:38.547Z | false | 54 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:52:38.547Z | false | 48 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:52:38.547Z | false | 116 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:52:24.582Z | false | 13 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:52:24.582Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:52:24.582Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:52:37.660Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:52:37.660Z | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:52:37.660Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:52:37.660Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:52:37.660Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:52:37.660Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:52:37.660Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:52:36.239Z | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:52:36.239Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:52:36.239Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:52:36.239Z | false | 4 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:52:36.239Z | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:52:36.239Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:52:36.759Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:52:36.790Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:52:38.754Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 3 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:50:00.000Z | false | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796442600/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:53:09.266Z | — | 22 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:53:09.266Z | false | 6 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:53:09.266Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:53:09.266Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:53:09.266Z | — | 29 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vnjiq0qhdigbsep0oj621 | 200 | — | 2026-12-05T03:53:09.266Z | — | 142 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:53:10.718Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:53:10.718Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:53:10.718Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/notifications/cmx9vnkn10003ig089xjz5tf5/read | 200 | — | 2026-12-05T03:53:10.718Z | — | 33 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:53:10.718Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 617 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=subscription-lapsed&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 16 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 127 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:53:12.292Z | — | 113 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vnlus0qhfigbsso89zyx0 | 204 | — | — | — | 186 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 220 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 48 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:53:13.507Z | — | 236 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:53:14.968Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:53:14.981Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:53:14.995Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:53:15.009Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:53:15.023Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:53:15.045Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:53:15.069Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:53:15.371Z | false | 292 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:53:16.198Z | false | 359 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/df031339-2f3a-40e7-b7d8-71bf81ec6f90 | 200 | 0 | 2026-12-05T03:53:16.037Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/df031339-2f3a-40e7-b7d8-71bf81ec6f90 | 200 | 0 | 2026-12-05T03:53:16.037Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/shelly/df031339-2f3a-40e7-b7d8-71bf81ec6f90 | 200 | 0 | 2026-12-05T03:53:16.037Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/integrations/actions/567733b2-5360-4407-850f-ab9ecae537ba | 200 | — | 2026-12-05T03:53:15.371Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/567733b2-5360-4407-850f-ab9ecae537ba | 200 | — | 2026-12-05T03:53:15.371Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/integrations/actions/567733b2-5360-4407-850f-ab9ecae537ba | 200 | — | 2026-12-05T03:53:15.371Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 96 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/df031339-2f3a-40e7-b7d8-71bf81ec6f90/switch | 409 | — | — | — | 107 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 171 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 60 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/home | 200 | — | 2026-12-05T03:53:16.037Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/home | 200 | — | 2026-12-05T03:53:16.037Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/home | 200 | 2 | 2026-12-05T03:53:16.037Z | false | 19 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/home/actions | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:53:21.424Z | false | 17 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vnmsj0qhgigbs00aor8yn/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/df031339-2f3a-40e7-b7d8-71bf81ec6f90 | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:53:24.466Z | false | 26 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:53:24.466Z | false | 5 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:53:24.466Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:53:24.466Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd | 200 | 0 | 2026-12-05T03:53:24.466Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd | 200 | 0 | 2026-12-05T03:53:24.466Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd | 200 | 1 | 2026-12-05T03:53:24.466Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd | 200 | — | 2026-12-05T03:53:24.466Z | false | 77 | pass | pass |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/space | 200 | — | 2026-12-05T03:53:24.466Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/space | 200 | — | 2026-12-05T03:53:24.466Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/space | 200 | 0 | 2026-12-05T03:53:24.466Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/invites | 200 | 0 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/invites | 200 | 0 | 2026-12-05T03:53:25.190Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/invites | 202 | — | 2026-12-05T03:53:25.686Z | false | 19 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/invites/missing | 204 | — | — | — | 21 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/lists | 201 | — | 2026-12-05T03:53:28.726Z | false | 47 | pass | pass |
| PATCH /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/lists/cmx9vnyja0qhkigbsvhtni8uh | 200 | — | 2026-12-05T03:53:28.726Z | false | 44 | pass | pass |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/lists/cmx9vnyja0qhkigbsvhtni8uh/items | 201 | — | 2026-12-05T03:53:29.945Z | false | 49 | pass | pass |
| PATCH /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/lists/cmx9vnyja0qhkigbsvhtni8uh/items/cmx9vnzh40qhmigbsf9w0imlh | 200 | — | 2026-12-05T03:53:29.945Z | false | 49 | pass | pass |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/notes | 201 | — | 2026-12-05T03:53:31.152Z | false | 50 | pass | pass |
| PATCH /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/notes/cmx9vo0en0qhoigbs1bgoyq3t | 200 | — | 2026-12-05T03:53:31.152Z | false | 49 | pass | pass |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/reminders | 201 | — | 2026-12-05T03:53:32.374Z | false | 72 | pass | pass |
| PATCH /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/reminders/cmx9vo1cl0qhqigbswewagyx1 | 200 | — | 2026-12-05T03:53:32.374Z | false | 59 | pass | pass |
| POST /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/notices/missing/read | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:53:34.192Z | — | 28 | pass | pass |
| PUT /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/devices/cmx9vo2r40qhrigbs0g57gxx7 | 200 | — | 2026-12-05T03:53:24.466Z | false | 54 | pass | pass |
| GET /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/household | 200 | — | 2026-12-05T03:53:32.374Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/household | 200 | — | 2026-12-05T03:53:32.374Z | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/household | 200 | 1 | 2026-12-05T03:53:32.374Z | false | 19 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/agenda | 200 | 0 | — | false | 12 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/agenda | 200 | 0 | 2026-12-05T03:53:36.155Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vo2r40qhrigbs0g57gxx7/household/actions | 200 | — | — | false | 54 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/devices/cmx9vo2r40qhrigbs0g57gxx7 | 204 | — | — | — | 53 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:53:37.291Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:53:37.309Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:53:37.844Z | false | 47 | pass | pass |
| DELETE /api/v1/me/parcels/4aff7b89-23ee-48c9-825d-1002af1187b6 | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:53:38.501Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:53:38.533Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:53:39.071Z | false | 147 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 66 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/calendars/connections/c06f36a2-72a1-4569-82cc-6b467d3bea80 | 200 | — | 2026-12-05T03:53:39.071Z | false | 61 | pass | pass |
| POST /api/v1/me/calendars/connections/c06f36a2-72a1-4569-82cc-6b467d3bea80/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 21 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 30 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/c06f36a2-72a1-4569-82cc-6b467d3bea80 | 204 | — | — | — | 53 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/lists/cmx9vnyja0qhkigbsvhtni8uh/items/cmx9vnzh40qhmigbsf9w0imlh | 204 | — | — | — | 52 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/lists/cmx9vnyja0qhkigbsvhtni8uh | 204 | — | — | — | 55 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/notes/cmx9vo0en0qhoigbs1bgoyq3t | 204 | — | — | — | 50 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd/reminders/cmx9vo1cl0qhqigbswewagyx1 | 204 | — | — | — | 54 | pass | pass |
| DELETE /api/v1/households/cmx9vnv8x0qhiigbskgqeyidd | 204 | — | — | — | 54 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 75 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 76 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 111 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:53:46.687Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 78 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 73 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 78 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 74 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 75 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 80 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 76 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 74 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 76 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 130 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 134 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 140 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 24 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:53:47.859Z | false | 24 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:53:47.887Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:53:47.982Z | false | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:53:39.063Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:53:48.018Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 22 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 34 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 29 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:53:49.245Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:53:49.270Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:53:49.760Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:53:50.364Z | false | 3 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 47 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 31 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 30 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 30 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:53:50.925Z | false | 40 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:53:50.925Z | false | 26 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:53:50.925Z | false | 29 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/47787f0d-2675-4248-a44b-e71fec9fa79e | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:53:52.735Z | false | 21 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:53:52.735Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:53:52.735Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:53:52.735Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9voh270qinigbsr7oqx6oe/label | 200 | — | — | false | 28 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 35 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 28 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 35 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vn7xh0qg7igbsrq0u1g7r | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vn7xh0qg7igbsrq0u1g7r | 200 | — | — | false | 26 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vn7xh0qg7igbsrq0u1g7r | 200 | — | 2026-12-05T03:53:39.063Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-f41a0b2bd5555656225d | 200 | 1 | 2026-12-05T03:53:47.937Z | false | 23 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-f41a0b2bd5555656225d | 200 | 1 | 2026-12-05T03:53:47.937Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-f41a0b2bd5555656225d | 200 | 1 | 2026-12-05T03:53:47.937Z | false | 30 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/admin/users/cmx9vodcw0004ig0822ofsyf3 | 200 | — | 2026-12-05T03:53:47.937Z | false | 35 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vodcw0004ig0822ofsyf3 | 200 | — | 2026-12-05T03:53:47.937Z | false | 48 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 44 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 31 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:53:54.685Z | false | 28 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 67 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 40 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 43 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 34 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 34 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 18 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:51:37.339Z | false | 31 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:51:37.339Z | false | 30 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:51:37.339Z | false | 25 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:53:55.770Z | false | 32 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-05T03:53:55.800Z | false | 65 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-05T03:53:55.800Z | false | 52 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-05T03:53:55.800Z | false | 53 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vn7xh0qg7igbsrq0u1g7r | 200 | 50 | 2026-12-05T03:53:55.968Z | false | 26 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vn7xh0qg7igbsrq0u1g7r | 200 | 50 | 2026-12-05T03:53:55.994Z | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9vn7xh0qg7igbsrq0u1g7r | 200 | 50 | 2026-12-05T03:53:56.022Z | false | 33 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 44 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:53:56.138Z | false | 29 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:53:56.369Z | — | 33 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 10 | 2026-12-05T03:51:30.604Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 10 | 2026-12-05T03:51:30.604Z | false | 32 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/experiments | 200 | 10 | 2026-12-05T03:51:30.604Z | false | 35 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:53:58.202Z | false | 39 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vola20qkyigbs5ctsaj4n | 200 | — | 2026-12-05T03:53:58.202Z | false | 38 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vola20qkyigbs5ctsaj4n/results | 200 | 0 | 2026-12-05T03:53:58.202Z | false | 59 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vola20qkyigbs5ctsaj4n/results | 200 | 0 | 2026-12-05T03:53:58.202Z | false | 26 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/experiments/cmx9vola20qkyigbs5ctsaj4n/results | 200 | 0 | 2026-12-05T03:53:58.202Z | false | 34 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 34 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 35 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:53:59.029Z | false | 21 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/experiments/cmx9vola20qkyigbs5ctsaj4n/events | 202 | — | — | false | 19 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/experiments | 200 | 0 | — | false | 29 | pass | pass |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/experiments | 200 | 0 | — | false | 28 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/experiments | 200 | 0 | 2026-12-05T03:53:59.480Z | false | 24 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/experiments/cmx9vola20qkyigbs5ctsaj4n/events | 202 | — | — | false | 27 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 40 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:54:00.080Z | false | 73 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/releases?version=0.0.0-audit.probe6a24694facab11d2 | 200 | 0 | — | false | 57 | pass | pass |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/releases?version=0.0.0-audit.probe6a24694facab11d2 | 200 | 0 | — | false | 27 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/releases?version=0.0.0-audit.probe6a24694facab11d2 | 200 | 0 | 2026-12-05T03:54:00.762Z | false | 34 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/releases/cmx9von5k0ql9igbsnald1idg/seen | 404 | — | — | — | 15 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/translations | 200 | 0 | — | false | 37 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 13 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:52:38.547Z | false | 15 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 9 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:52:38.547Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/narration | 200 | — | — | false | 48 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 7 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/coverage | 404 | — | — | — | 34 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/story-summary | 404 | — | — | — | 52 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 28 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 15 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:54:04.303Z | false | 14 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:51:37.339Z | false | 44 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:51:37.339Z | false | 26 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:51:37.339Z | false | 31 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 19 | 2026-12-05T03:51:37.735Z | false | 44 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 19 | 2026-12-05T03:51:37.735Z | false | 31 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 19 | 2026-12-05T03:51:37.735Z | false | 28 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:54:04.870Z | false | 41 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/analytics-settings | 200 | — | — | false | 59 | pass | pass |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/analytics-settings | 200 | — | — | false | 382 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/analytics-settings | 200 | — | 2026-12-05T03:53:48.512Z | false | 47 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/feedback | 201 | — | 2026-12-05T03:54:06.066Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/feature-flags | 200 | 49 | — | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/feature-flags | 200 | 49 | 2026-12-05T03:53:58.960Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vn7xh0qg7igbsrq0u1g7r&paired=true&online=true | 200 | 1 | 2026-12-05T03:54:06.668Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vn7xh0qg7igbsrq0u1g7r&paired=true&online=true | 200 | 1 | 2026-12-05T03:54:06.668Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9vn7xh0qg7igbsrq0u1g7r&paired=true&online=true | 200 | 1 | 2026-12-05T03:54:06.668Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s | 200 | — | 2026-12-05T03:54:06.668Z | false | 21 | pass | pass |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s | 200 | — | 2026-12-05T03:54:06.668Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s | 200 | — | 2026-12-05T03:54:06.668Z | false | 22 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:54:07.296Z | false | 33 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vosan0qmcigbsre5zo4pa | 200 | — | 2026-12-05T03:54:07.296Z | false | 28 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vojv40qkpigbsbt1ooj2s | 200 | 1 | 2026-12-05T03:54:07.296Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vojv40qkpigbsbt1ooj2s | 200 | 1 | 2026-12-05T03:54:07.296Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vojv40qkpigbsbt1ooj2s | 200 | 1 | 2026-12-05T03:54:07.296Z | false | 24 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9vosan0qmcigbsre5zo4pa | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:54:09.116Z | false | 29 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:54:09.116Z | false | 23 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:54:09.116Z | false | 42 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:54:09.116Z | false | 25 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/broadcasts | 200 | 1 | 2026-12-05T03:54:09.116Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/broadcasts | 200 | 1 | 2026-12-05T03:54:09.116Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/broadcasts | 200 | 1 | 2026-12-05T03:54:09.116Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9votp70qmqigbsjwmtfem2 | 204 | — | — | — | 27 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vodd80005ig08txqrkmw6 | 200 | — | 2026-12-05T03:54:10.329Z | false | 35 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:54:10.329Z | false | 36 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:54:10.329Z | false | 57 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:54:10.329Z | false | 55 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9vodd80005ig08txqrkmw6 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:54:06.066Z | false | 41 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:54:06.066Z | false | 53 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:54:06.066Z | false | 55 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9voddj0007ig08pqiddv1s | 200 | — | 2026-12-05T03:53:47.960Z | false | 43 | pass | pass |
| GET /api/v1/me/devices/cmx9vojv40qkpigbsbt1ooj2s/log-consents | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9vojv40qkpigbsbt1ooj2s/log-consents | 200 | 0 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/devices/cmx9vojv40qkpigbsbt1ooj2s/log-consents | 200 | 0 | 2026-12-05T03:54:11.581Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/devices/cmx9vojv40qkpigbsbt1ooj2s/log-consents | 201 | — | 2026-12-05T03:54:12.120Z | false | 33 | pass | pass |
| POST /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 202 | — | 2026-12-05T03:54:12.754Z | false | 44 | pass | pass |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 34 | pass | pass |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 34 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 35 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests/cmx9vowia0qnmigbs9xqew0n1/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests/cmx9vowia0qnmigbs9xqew0n1 | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests/cmx9vowia0qnmigbs9xqew0n1 | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 25 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices/cmx9vojv40qkpigbsbt1ooj2s/log-requests/cmx9vowia0qnmigbs9xqew0n1 | 200 | 1 | 2026-12-05T03:54:12.754Z | false | 28 | pass | pass · Selected subscription-lapsed state; canonical response. |
| DELETE /api/v1/me/devices/cmx9vojv40qkpigbsbt1ooj2s/log-consents/cmx9vow0o0qniigbsrv4779pa | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 107 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 15 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:54:14.351Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 22 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:54:14.419Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:54:14.444Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:54:14.464Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:52:36.239Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:54:14.512Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:54:14.539Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 75 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 55 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 41 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 60 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:54:21.253Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 435 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 506 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:54:23.289Z | false | 538 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 11 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 21 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 21 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:54:24.584Z | — | 31 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:54:26.407Z | false | 35 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:54:26.430Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:54:26.437Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:54:26.447Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/images/fa18650e-ccc3-4696-a86f-29c0cb7a736c | 200 | — | 2026-12-05T03:54:27.013Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/fa18650e-ccc3-4696-a86f-29c0cb7a736c/url | 200 | — | 2026-12-05T03:54:27.013Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=fa18650e-ccc3-4696-a86f-29c0cb7a736c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=fa18650e-ccc3-4696-a86f-29c0cb7a736c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:54:27.013Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=fa18650e-ccc3-4696-a86f-29c0cb7a736c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:54:27.013Z | false | 15 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/img/info?assetId=fa18650e-ccc3-4696-a86f-29c0cb7a736c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:54:27.013Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/me/images/fa18650e-ccc3-4696-a86f-29c0cb7a736c/url | 200 | — | 2026-12-05T03:54:27.013Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=fa18650e-ccc3-4696-a86f-29c0cb7a736c&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/images | 200 | 1 | 2026-12-05T03:54:28.261Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/images | 200 | 1 | 2026-12-05T03:54:28.268Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/images | 200 | 1 | 2026-12-05T03:54:28.277Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/images/fa18650e-ccc3-4696-a86f-29c0cb7a736c/url | 200 | — | 2026-12-05T03:54:27.013Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/fa18650e-ccc3-4696-a86f-29c0cb7a736c | 204 | — | — | — | 29 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:54:30.054Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/status | 200 | — | 2026-12-05T03:54:24.584Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/status | 200 | — | 2026-12-05T03:54:24.584Z | — | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/status | 200 | — | 2026-12-05T03:54:24.584Z | false | 10 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:54:24.584Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:54:24.584Z | false | 4 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:54:24.584Z | false | 7 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PATCH /api/v1/me/devices/cmx9vp5mv0qo3igbs8oawtcfc | 200 | — | 2026-12-05T03:54:24.584Z | — | 28 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/display-settings | 200 | 11 | — | — | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/display-settings | 200 | 11 | 2026-12-05T03:54:25.786Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| PUT /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/display-settings | 200 | 11 | — | — | 76 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/feed | 200 | 87 | 2026-12-05T03:54:31.349Z | false | 887 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/feed | 200 | 87 | 2026-12-05T03:54:31.349Z | false | 100 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/feed | 200 | 87 | 2026-12-05T03:54:31.349Z | false | 327 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/events | 202 | — | — | — | 69 | pass | pass |
| POST /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/heartbeat | 200 | 0 | — | — | 26 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:54:33.372Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:54:33.372Z | false | 46 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:54:33.372Z | false | 47 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/actions | 201 | — | 2026-12-05T03:54:33.984Z | — | 27 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/actions | 200 | 1 | 2026-12-05T03:54:33.984Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/actions | 200 | 1 | 2026-12-05T03:54:33.984Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/actions | 200 | 1 | 2026-12-05T03:54:33.984Z | false | 8 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/actions/cmx9vpcw00qodigbsetl9ut76/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/devices/cmx9vp5mv0qo3igbs8oawtcfc/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:54:34.619Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 16 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 16 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 16 | pass | pass · Unchanged active state. |
| GET /api/v1/s/29mmbDk97YUH | 302 | — | — | — | 31 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 53 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 49 | pass | pass · Selected subscription-lapsed state; native response. |
| DELETE /api/v1/me/devices/cmx9vp5mv0qo3igbs8oawtcfc | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 325 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 306 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 356 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 460 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:52:38.547Z | false | 24 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:52:38.547Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:52:38.547Z | false | 29 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 26 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 25 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:47:59.706Z | false | 23 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:52:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:52:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:52:00.000Z | false | 11 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:52:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:52:00.000Z | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:52:00.000Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 22 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 42 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 65 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 64 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:52:25.185Z | false | 72 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 28 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:52:24.714Z | false | 30 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 16 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:52:25.648Z | false | 16 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 31 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 31 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:52:24.714Z | false | 38 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:32:24.582Z | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:32:24.582Z | false | 16 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T03:32:24.582Z | false | 20 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:52:24.714Z | false | 9 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 11 | pass | pass · Selected subscription-lapsed state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 21 | pass | pass · Selected subscription-lapsed state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 14 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=subscription-lapsed&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 12 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 13 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=subscription-lapsed&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 12 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
