# Isolated mock backend endpoint audit (mock-scenarios-1796428156637-slow)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 55 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 14 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 11 | pass | pass · Selected slow state; native response. |
| GET /health/ready | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 174 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 3169 | pass | pass · Selected slow state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:58:51.930Z | false | 3333 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:59:04.100Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 3013 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3008 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3018 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 328 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:58:39.414Z | false | 17 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:58:39.414Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:58:39.414Z | false | 3036 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:59:22.599Z | false | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:59:22.599Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:59:22.599Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:59:34.693Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:59:40.731Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:59:46.762Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:58:27.363Z | false | 12 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:58:27.363Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:58:27.363Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:58:27.363Z | false | 12 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:58:27.363Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:58:27.363Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 9 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 3032 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 3056 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 3038 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 3052 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T00:00:23.263Z | false | 3035 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-04T23:58:25.793Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T00:00:35.321Z | false | 3007 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:58:24.060Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:58:24.060Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:58:24.060Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3008 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:58:27.363Z | false | 27 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:58:27.363Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:58:27.363Z | false | 3061 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T00:01:05.592Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:58:24.060Z | false | 41 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:58:24.060Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:58:24.060Z | false | 3042 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T00:01:17.748Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 3042 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:58:25.361Z | false | 3050 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 3035 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T00:01:29.997Z | false | 3044 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T00:01:48.141Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-04T23:58:36.796Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-04T23:58:25.325Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 134 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 3119 | pass | pass · Selected slow state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 3125 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T00:02:12.624Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 333 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T00:02:19.557Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T00:02:25.610Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:58:27.363Z | — | 8 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:58:27.363Z | — | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:58:27.363Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T00:02:32.909Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:02:32.909Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:02:32.909Z | — | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T00:02:32.909Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:02:39.099Z | false | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:02:39.099Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T00:02:39.099Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9nf43e0001igu8crikkn81 | 200 | — | 2026-12-05T00:02:39.099Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9nezbh0d2vigpwzv069l27 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 3 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T00:02:53.763Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9nfaqc0d2xigpwtbcerwo3 | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9nfaqc0d2xigpwtbcerwo3 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T00:03:01.043Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 229 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 3157 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 3186 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:03:07.703Z | — | 8 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:03:07.703Z | — | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T00:03:07.703Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:58:24.060Z | false | 18 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:58:24.060Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:58:24.060Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T00:03:20.462Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:03:20.462Z | — | 5 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:03:20.462Z | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T00:03:20.462Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9ng00d0d31igpwxz94iu4h | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-04T23:57:49.157Z | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-04T23:57:49.157Z | — | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-04T23:57:49.157Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-04T23:57:49.157Z | false | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-04T23:57:49.157Z | false | 3027 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-04T23:57:49.157Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 13 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T00:03:44.713Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:58:37.276Z | true | 69 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:58:37.276Z | true | 3072 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:58:37.276Z | true | 3080 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T00:03:57.010Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 11 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 11 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 9 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:58:36.667Z | false | 9 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:58:36.667Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:58:36.667Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:58:36.059Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:58:36.059Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:58:36.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:58:36.000Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:58:36.000Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:58:36.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:58:36.000Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:58:36.000Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 20 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-04T23:58:36.059Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05 | false | 38 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05 | false | 3036 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05 | false | 3079 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05 | false | 47 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05 | false | 3054 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05 | false | 3110 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:58:27.363Z | false | 20 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:58:27.363Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:58:27.363Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:58:36.796Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:58:36.796Z | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:58:36.796Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:58:36.796Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:00:00.000Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T02:00:00.000Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:58:36.796Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:58:36.796Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:58:36.796Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:58:36.059Z | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:58:36.059Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:58:36.059Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:58:36.059Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:58:36.059Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:58:36.059Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:58:36.305Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:58:36.318Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T00:00:00.000Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:58:27.363Z | false | 15 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:58:27.363Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:58:27.363Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:50:00.000Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796428200/0/0/0.png | 200 | — | — | — | 3018 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:07:44.118Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:07:44.118Z | false | 5 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:07:44.118Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T00:07:44.118Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T00:07:44.118Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9nlng50d3rigpwnapummm6 | 200 | — | 2026-12-05T00:07:44.118Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:07:50.859Z | false | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:07:50.859Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T00:07:50.859Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/notifications/cmx9nlsnf0003igu86u0ooa6d/read | 200 | — | 2026-12-05T00:07:50.859Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T00:07:50.859Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 278 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 3025 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T00:08:00.614Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9nm06e0d3tigpw35nv5bqa | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:08:01.818Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T00:08:09.085Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:08:15.125Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T00:08:21.160Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T00:08:27.185Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T00:08:33.207Z | false | 3006 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T00:08:39.241Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T00:08:45.274Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T00:08:45.311Z | false | 42 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T00:08:45.912Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d6d43b17-6ec4-4c21-a6ad-31265e0f9ebb | 200 | 0 | 2026-12-05T00:08:45.904Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/d6d43b17-6ec4-4c21-a6ad-31265e0f9ebb | 200 | 0 | 2026-12-05T00:08:45.904Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/shelly/d6d43b17-6ec4-4c21-a6ad-31265e0f9ebb | 200 | 0 | 2026-12-05T00:08:45.904Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/actions/fc653f09-1a30-4016-862d-d237fccf5b0c | 200 | — | 2026-12-05T00:08:45.311Z | false | 8 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/fc653f09-1a30-4016-862d-d237fccf5b0c | 200 | — | 2026-12-05T00:08:45.311Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/actions/fc653f09-1a30-4016-862d-d237fccf5b0c | 200 | — | 2026-12-05T00:08:45.311Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d6d43b17-6ec4-4c21-a6ad-31265e0f9ebb/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3009 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3016 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3013 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/home | 200 | — | 2026-12-05T00:08:45.904Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/home | 200 | — | 2026-12-05T00:08:45.904Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/home | 200 | 2 | 2026-12-05T00:08:45.904Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T00:09:24.648Z | false | 17 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9nm13u0d3uigpwj6gaxfet/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d6d43b17-6ec4-4c21-a6ad-31265e0f9ebb | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T00:09:27.678Z | false | 14 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:09:27.678Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:09:27.678Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T00:09:27.678Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs | 200 | 0 | 2026-12-05T00:09:27.678Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs | 200 | 0 | 2026-12-05T00:09:27.678Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs | 200 | 1 | 2026-12-05T00:09:27.678Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs | 200 | — | 2026-12-05T00:09:27.678Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/space | 200 | — | 2026-12-05T00:09:27.678Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/space | 200 | — | 2026-12-05T00:09:27.678Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/space | 200 | 0 | 2026-12-05T00:09:27.678Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/invites | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/invites | 200 | 0 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/invites | 200 | 0 | 2026-12-05T00:09:51.882Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/invites | 202 | — | 2026-12-05T00:09:51.901Z | false | 18 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/invites/missing | 204 | — | — | — | 15 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/lists | 201 | — | 2026-12-05T00:09:54.953Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/lists/cmx9nogeg0d3yigpw4yfej2rl | 200 | — | 2026-12-05T00:09:54.953Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/lists/cmx9nogeg0d3yigpw4yfej2rl/items | 201 | — | 2026-12-05T00:09:56.176Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/lists/cmx9nogeg0d3yigpw4yfej2rl/items/cmx9nohcf0d40igpwlkrjpq42 | 200 | — | 2026-12-05T00:09:56.176Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/notes | 201 | — | 2026-12-05T00:09:57.385Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/notes/cmx9noia00d42igpwll4o62ho | 200 | — | 2026-12-05T00:09:57.385Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/reminders | 201 | — | 2026-12-05T00:09:58.608Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/reminders/cmx9noj800d44igpw8y60zcd7 | 200 | — | 2026-12-05T00:09:58.608Z | false | 24 | pass | pass |
| POST /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:10:00.415Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/devices/cmx9nokm70d45igpwnxtry17l | 200 | — | 2026-12-05T00:09:27.678Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmx9nokm70d45igpwnxtry17l/household | 200 | — | 2026-12-05T00:09:58.608Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx9nokm70d45igpwnxtry17l/household | 200 | — | 2026-12-05T00:09:58.608Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nokm70d45igpwnxtry17l/household | 200 | 1 | 2026-12-05T00:09:58.608Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9nokm70d45igpwnxtry17l/agenda | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9nokm70d45igpwnxtry17l/agenda | 200 | 0 | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nokm70d45igpwnxtry17l/agenda | 200 | 0 | 2026-12-05T00:10:14.377Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9nokm70d45igpwnxtry17l/household/actions | 200 | — | — | false | 33 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/devices/cmx9nokm70d45igpwnxtry17l | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T00:10:21.061Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T00:10:27.096Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T00:10:27.122Z | false | 40 | pass | pass |
| DELETE /api/v1/me/parcels/61d87f07-3a4e-408c-b43a-1514a75e3dca | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T00:10:33.773Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T00:10:39.833Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T00:10:39.848Z | false | 53 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 28 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/calendars/connections/ff477fbb-cbc9-4a06-9484-b21ceac6a7d6 | 200 | — | 2026-12-05T00:10:39.848Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/ff477fbb-cbc9-4a06-9484-b21ceac6a7d6/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/ff477fbb-cbc9-4a06-9484-b21ceac6a7d6 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/lists/cmx9nogeg0d3yigpw4yfej2rl/items/cmx9nohcf0d40igpwlkrjpq42 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/lists/cmx9nogeg0d3yigpw4yfej2rl | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/notes/cmx9noia00d42igpwll4o62ho | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs/reminders/cmx9noj800d44igpw8y60zcd7 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9nnvct0d3wigpw6nu6r6xs | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 80 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 3080 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 3101 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T00:11:04.960Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 108 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 3089 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 3085 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 73 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 3097 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 3088 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 76 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 3076 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 3087 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 124 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 3179 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 3148 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T00:11:36.270Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T00:11:42.314Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3006 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3005 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T00:12:00.441Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T00:12:00.447Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T00:12:12.509Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 20 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 24 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 3027 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T00:12:25.260Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T00:12:31.308Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T00:12:37.381Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T00:12:43.452Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 42 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:12:43.481Z | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:12:43.481Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T00:12:43.481Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/7beb09d0-df02-4212-aecd-f2c80b1fcd0a | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T00:12:56.843Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:12:56.843Z | false | 4 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:12:56.843Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T00:12:56.843Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9nscqy0d51igpwkghj9yyi/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:49:38.004Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9nejw40d2tigpw3gbojosq | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9nejw40d2tigpw3gbojosq | 200 | — | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9nejw40d2tigpw3gbojosq | 200 | — | 2026-12-05T00:13:02.901Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-b0b67cd4be1f0eb38199 | 200 | 1 | 2026-12-05T00:11:54.380Z | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b0b67cd4be1f0eb38199 | 200 | 1 | 2026-12-05T00:11:54.380Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-b0b67cd4be1f0eb38199 | 200 | 1 | 2026-12-05T00:11:54.380Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/admin/users/cmx9nr0jw0004igu88zgb1u4k | 200 | — | 2026-12-05T00:11:54.380Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx9nr0jw0004igu88zgb1u4k | 200 | — | 2026-12-05T00:11:54.380Z | false | 25 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 3033 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T00:13:27.833Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 38 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:49:37.137Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:49:37.137Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 11 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:49:37.132Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 10 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:57:49.157Z | false | 13 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:57:49.157Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:57:49.157Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T00:13:46.068Z | false | 17 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-05T00:13:46.077Z | false | 20 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-05T00:13:46.077Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-05T00:13:46.077Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9nejw40d2tigpw3gbojosq | 200 | 50 | 2026-12-05T00:13:52.153Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9nejw40d2tigpw3gbojosq | 200 | 50 | 2026-12-05T00:13:55.177Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9nejw40d2tigpw3gbojosq | 200 | 50 | 2026-12-05T00:13:58.199Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 3032 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T00:14:04.279Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:14:04.289Z | — | 17 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-04T23:57:42.495Z | false | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-04T23:57:42.495Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-04T23:57:42.495Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T00:14:11.608Z | false | 19 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ntyfs0d7cigpw3umez856 | 200 | — | 2026-12-05T00:14:11.608Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ntyfs0d7cigpw3umez856/results | 200 | 0 | 2026-12-05T00:14:11.608Z | false | 19 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ntyfs0d7cigpw3umez856/results | 200 | 0 | 2026-12-05T00:14:11.608Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/experiments/cmx9ntyfs0d7cigpw3umez856/results | 200 | 0 | 2026-12-05T00:14:11.608Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T00:14:24.359Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/experiments/cmx9ntyfs0d7cigpw3umez856/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/experiments | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/experiments | 200 | 0 | — | false | 3032 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/experiments | 200 | 0 | 2026-12-05T00:14:30.471Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/experiments/cmx9ntyfs0d7cigpw3umez856/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T00:14:36.556Z | false | 28 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/releases?version=0.0.0-audit.probe182cd05b3b703776 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/releases?version=0.0.0-audit.probe182cd05b3b703776 | 200 | 0 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/releases?version=0.0.0-audit.probe182cd05b3b703776 | 200 | 0 | 2026-12-05T00:14:42.651Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/releases/cmx9nuhpl0d7nigpwyo8r4zza/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 3009 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 6 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/translations | 200 | 0 | — | false | 27 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:58:37.296Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:58:37.296Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/narration | 200 | — | — | false | 31 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 3008 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3010 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/coverage | 404 | — | — | — | 30 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 11 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 7 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3010 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/story-summary | 404 | — | — | — | 26 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 14 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:15:22.704Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:57:49.157Z | false | 25 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:57:49.157Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:57:49.157Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-04T23:57:49.540Z | false | 21 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-04T23:57:49.540Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-04T23:57:49.540Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T00:15:40.927Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/analytics-settings | 200 | — | — | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/analytics-settings | 200 | — | 2026-12-05T00:12:12.533Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/feedback | 201 | — | 2026-12-05T00:15:47.618Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/feature-flags | 200 | 49 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/feature-flags | 200 | 49 | 2026-12-05T00:15:43.976Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9nejw40d2tigpw3gbojosq&paired=true&online=true | 200 | 1 | 2026-12-05T00:15:53.678Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9nejw40d2tigpw3gbojosq&paired=true&online=true | 200 | 1 | 2026-12-05T00:15:53.678Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9nejw40d2tigpw3gbojosq&paired=true&online=true | 200 | 1 | 2026-12-05T00:15:53.678Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9 | 200 | — | 2026-12-05T00:15:53.678Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9 | 200 | — | 2026-12-05T00:15:53.678Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9 | 200 | — | 2026-12-05T00:15:53.678Z | false | 3035 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T00:16:05.855Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9nwelb0d8qigpw1z6sc1gb | 200 | — | 2026-12-05T00:16:05.855Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ntssh0d73igpwn72rwdw9 | 200 | 1 | 2026-12-05T00:16:05.855Z | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ntssh0d73igpwn72rwdw9 | 200 | 1 | 2026-12-05T00:16:05.855Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ntssh0d73igpwn72rwdw9 | 200 | 1 | 2026-12-05T00:16:05.855Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9nwelb0d8qigpw1z6sc1gb | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T00:16:13.155Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:16:13.155Z | false | 13 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:16:13.155Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T00:16:13.155Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/broadcasts | 200 | 1 | 2026-12-05T00:16:13.155Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/broadcasts | 200 | 1 | 2026-12-05T00:16:13.155Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/broadcasts | 200 | 1 | 2026-12-05T00:16:13.155Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9nwk820d94igpwve71iilt | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9nr0k70005igu8tny022nk | 200 | — | 2026-12-05T00:16:25.917Z | false | 21 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:16:25.917Z | false | 15 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:16:25.917Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T00:16:25.917Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9nr0k70005igu8tny022nk | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:15:47.618Z | false | 16 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:15:47.618Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T00:15:47.618Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9nr0kd0007igu8a4j9me6s | 200 | — | 2026-12-05T00:11:54.397Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9ntssh0d73igpwn72rwdw9/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/devices/cmx9ntssh0d73igpwn72rwdw9/log-consents | 200 | 0 | — | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/devices/cmx9ntssh0d73igpwn72rwdw9/log-consents | 200 | 0 | 2026-12-05T00:16:44.116Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/devices/cmx9ntssh0d73igpwn72rwdw9/log-consents | 201 | — | 2026-12-05T00:16:44.135Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 202 | — | 2026-12-05T00:16:44.757Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests/cmx9nx8lx0da0igpwxhjhf0th/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests/cmx9nx8lx0da0igpwxhjhf0th | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests/cmx9nx8lx0da0igpwxhjhf0th | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9ntssh0d73igpwn72rwdw9/log-requests/cmx9nx8lx0da0igpwxhjhf0th | 200 | 1 | 2026-12-05T00:16:44.757Z | false | 3038 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/devices/cmx9ntssh0d73igpwn72rwdw9/log-consents/cmx9nx84n0d9wigpwon0ncvyg | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 26 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 3041 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 3136 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T00:17:15.349Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 3034 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T00:17:27.455Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T00:17:33.501Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T00:17:39.546Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:58:36.059Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T00:17:51.632Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T00:17:57.672Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 32 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T00:18:10.417Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 378 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 3442 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T00:18:17.673Z | false | 3408 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T00:18:24.976Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/status | 200 | — | 2026-12-05T00:18:24.976Z | — | 8 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/status | 200 | — | 2026-12-05T00:18:24.976Z | — | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/status | 200 | — | 2026-12-05T00:18:24.976Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:18:24.976Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:18:24.976Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T00:18:24.976Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/devices/cmx9nzdxr0dahigpws9h87f1i | 200 | — | 2026-12-05T00:18:24.976Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/display-settings | 200 | 11 | — | — | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/display-settings | 200 | 11 | 2026-12-05T00:18:26.185Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/display-settings | 200 | 11 | — | — | 32 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/feed | 200 | 87 | 2026-12-05T00:18:44.394Z | false | 560 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/feed | 200 | 87 | 2026-12-05T00:18:47.967Z | false | 3522 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/feed | 200 | 87 | 2026-12-05T00:18:47.967Z | false | 3335 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/events | 202 | — | — | — | 79 | pass | pass |
| POST /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:18:52.511Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:18:52.511Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T00:18:52.511Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/actions | 201 | — | 2026-12-05T00:18:58.596Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/actions | 200 | 1 | 2026-12-05T00:18:58.596Z | false | 5 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/actions | 200 | 1 | 2026-12-05T00:18:58.596Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/actions | 200 | 1 | 2026-12-05T00:18:58.596Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/actions/cmx9o03vo0dapigpwghvfvf6c/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/update?version=7.0.0&channel=stable | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/update?version=7.0.0&channel=stable | 200 | — | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9nzdxr0dahigpws9h87f1i/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T00:19:10.707Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 17 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 3034 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:49:36.583Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 9 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:49:36.583Z | — | 15 | pass | pass · Unchanged active state. |
| GET /api/v1/s/nNzzBqauAAP1 | 302 | — | — | — | 3029 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3013 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 46 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 46 | pass | pass · Selected slow state; native response. |
| DELETE /api/v1/me/devices/cmx9nzdxr0dahigpws9h87f1i | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 339 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 315 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 340 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 484 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:58:37.296Z | true | 48 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:58:37.296Z | true | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:58:37.296Z | true | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | true | 24 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | — | true | 3031 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=et | 200 | 4 | 2026-12-04T23:49:35.745Z | true | 3040 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | true | 29 | pass | pass |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | — | true | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/cmx9mybhx005uigpwvs8pvui2/briefing?language=en | 200 | 4 | 2026-12-04T23:49:35.745Z | true | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:58:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:58:00.000Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:58:00.000Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:58:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:58:00.000Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:58:00.000Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 3031 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 3072 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 60 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 3065 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-04T23:58:27.776Z | false | 3068 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 39 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 3041 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-04T23:58:27.434Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-04T23:58:28.102Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 26 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 3038 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-04T23:58:27.434Z | false | 3035 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:38:27.363Z | false | 22 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:38:27.363Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:38:27.363Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:58:27.434Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:51:35.188Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 3024 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:49:35.748Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-04T23:49:35.742Z | false | 3013 | pass | pass · Validated typed selected-state frame. |

Passed 808/808. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
