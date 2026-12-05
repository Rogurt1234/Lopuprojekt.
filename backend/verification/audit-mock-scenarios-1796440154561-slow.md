# Isolated mock backend endpoint audit (mock-scenarios-1796440154561-slow)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 56 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 10 | pass | pass · Selected slow state; native response. |
| GET /health/ready | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 168 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 3200 | pass | pass · Selected slow state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-05T03:19:48.593Z | false | 3293 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-05T03:20:00.751Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 3018 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3017 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3004 | pass | pass · Selected slow state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3014 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 333 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:19:35.647Z | false | 16 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:19:35.647Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T03:19:35.647Z | false | 3051 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:20:19.282Z | false | 17 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:20:19.282Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:20:19.282Z | false | 3036 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:17:09.227Z | false | 36 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:17:09.227Z | false | 3044 | pass | pass · Selected slow state; native response. |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:17:09.227Z | false | 3063 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 16 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:09:47.946Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3004 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-05T03:20:43.620Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-05T03:20:49.657Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | 2026-12-05T03:20:55.700Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:19:16.573Z | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:19:16.573Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T03:19:16.573Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:19:16.573Z | false | 10 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:19:16.573Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:19:16.573Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 11 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 3045 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 3075 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 3049 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 3077 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 57 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 3057 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-05T03:21:32.343Z | false | 3053 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 19 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-05T03:19:11.403Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-05T03:21:44.466Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:19:06.019Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:19:06.019Z | false | 3029 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T03:19:06.019Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:19:16.573Z | false | 27 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:19:16.573Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-05T03:19:16.573Z | false | 3038 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-05T03:22:14.750Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:22:14.782Z | false | 175 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:22:17.946Z | false | 3057 | pass | pass · Selected slow state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:22:21.028Z | false | 3075 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-05T03:22:27.114Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 3031 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-05T03:19:10.223Z | false | 3051 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 3043 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-05T03:22:39.373Z | false | 3052 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 5 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T03:22:57.489Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-05T03:19:31.912Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-05T03:19:10.164Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 302 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 3302 | pass | pass · Selected slow state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 3337 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-05T03:23:22.533Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 377 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 312 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-05T03:23:29.495Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:23:29.505Z | false | 17 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:23:29.534Z | false | 23 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:23:32.568Z | false | 3034 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T03:23:35.610Z | false | 3041 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:23:35.637Z | false | 26 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:23:38.653Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:23:41.682Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-05T03:23:47.747Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 54 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:19:16.573Z | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:19:16.573Z | — | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:19:16.573Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:23:55.045Z | — | 27 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:23:55.045Z | — | 6 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:23:55.045Z | — | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:23:55.045Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:24:01.364Z | false | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:24:01.364Z | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:24:01.364Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9um2tv0001igs4ak9yc7yf | 200 | — | 2026-12-05T03:24:01.364Z | — | 28 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9ulxyd0d47igbs1eocgstb | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 21 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-05T03:24:16.170Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9um9jt0d49igbst1ex417a | 200 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9um9jt0d49igbst1ex417a | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-05T03:24:23.429Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 233 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 3221 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 3235 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 35 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:24:30.219Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:24:30.219Z | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:24:30.219Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:19:06.019Z | false | 16 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:19:06.019Z | false | 3029 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:19:06.019Z | false | 3040 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:24:43.029Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:24:43.029Z | — | 7 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:24:43.029Z | — | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:24:43.029Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9umyz80d4digbsq640ins3 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-05T03:18:23.517Z | — | 16 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-05T03:18:23.517Z | — | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-05T03:18:23.517Z | false | 3035 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-05T03:18:23.517Z | false | 22 | pass | pass |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-05T03:18:23.517Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-05T03:18:23.517Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-05T03:25:07.313Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 55 | pass | pass |
| GET /metrics | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:19:32.887Z | true | 104 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:19:32.887Z | true | 3085 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-05T03:19:32.887Z | true | 3099 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-05T03:25:19.721Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 12 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 11 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3077 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3388 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 622 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3032 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 18 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3040 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:19:31.710Z | false | 13 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:19:31.710Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T03:19:31.710Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 3036 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T02:19:30.358Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:19:30.358Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:19:30.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:19:30.000Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T03:19:30.000Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:19:30.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:19:30.000Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T03:19:30.000Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-05T03:19:30.358Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:19:30.358Z | false | 47 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T03:19:30.358Z | false | 3070 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-05T03:19:30.358Z | false | 3090 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:19:32.933Z | false | 72 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-05T03:19:32.933Z | false | 3088 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T03:19:32.933Z | false | 3118 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:19:16.573Z | false | 24 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:19:16.573Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T03:19:16.573Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-05T03:19:31.912Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 3038 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 19 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:19:31.912Z | false | 10 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:19:31.912Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-05T03:19:31.912Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:15:00.000Z | false | 14 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:15:00.000Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:15:00.000Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:19:31.912Z | false | 17 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:19:31.912Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T05:19:31.912Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:19:30.358Z | false | 12 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:19:30.358Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T03:19:30.358Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:19:30.358Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:19:30.358Z | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-05T03:19:30.358Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 16 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-05T03:19:30.952Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-05T03:19:30.991Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-05T03:19:33.176Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:10:00.000Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796440200/0/0/0.png | 200 | — | — | — | 3018 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:29:08.327Z | — | 272 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:29:08.327Z | false | 8 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:29:08.327Z | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:29:08.327Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:29:08.327Z | — | 59 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9usnom0d53igbsiqcrxvce | 200 | — | 2026-12-05T03:29:08.327Z | — | 192 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:29:15.516Z | false | 14 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:29:15.516Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:29:15.516Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/notifications/cmx9ust8c0003igs4ao1jlus6/read | 200 | — | 2026-12-05T03:29:15.516Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:29:15.516Z | false | 24 | pass | pass · Replay strictly after Last-Event-ID 278 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 3022 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:29:25.642Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9ut11l0d55igbs2102z9v2 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:29:26.868Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-05T03:29:34.127Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:29:40.163Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-05T03:29:46.205Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-05T03:29:52.241Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-05T03:29:58.269Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-05T03:30:04.311Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-05T03:30:10.360Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:30:10.394Z | false | 39 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:30:11.000Z | false | 40 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/9f6132dd-3915-476e-af1b-4ea191b53281 | 200 | 0 | 2026-12-05T03:30:10.989Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/9f6132dd-3915-476e-af1b-4ea191b53281 | 200 | 0 | 2026-12-05T03:30:10.989Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/shelly/9f6132dd-3915-476e-af1b-4ea191b53281 | 200 | 0 | 2026-12-05T03:30:10.989Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/actions/14390512-e14b-4fdd-8840-083c50f18dad | 200 | — | 2026-12-05T03:30:10.394Z | false | 5 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/14390512-e14b-4fdd-8840-083c50f18dad | 200 | — | 2026-12-05T03:30:10.394Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/actions/14390512-e14b-4fdd-8840-083c50f18dad | 200 | — | 2026-12-05T03:30:10.394Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/9f6132dd-3915-476e-af1b-4ea191b53281/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3018 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3014 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3011 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/home | 200 | — | 2026-12-05T03:30:10.989Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/home | 200 | — | 2026-12-05T03:30:10.989Z | false | 3029 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/home | 200 | 2 | 2026-12-05T03:30:10.989Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/home/actions | 409 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/automations/audit-missing/override | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:30:49.770Z | false | 20 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9ut1zo0d56igbsu5gbz6jz/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/9f6132dd-3915-476e-af1b-4ea191b53281 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:30:52.801Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:30:52.801Z | false | 8 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:30:52.801Z | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:30:52.801Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi | 200 | 0 | 2026-12-05T03:30:52.801Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi | 200 | 0 | 2026-12-05T03:30:52.801Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi | 200 | 1 | 2026-12-05T03:30:52.801Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/households/cmx9uuwao0d58igbsxo49r8mi | 200 | — | 2026-12-05T03:30:52.801Z | false | 32 | pass | pass |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/space | 200 | — | 2026-12-05T03:30:52.801Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/space | 200 | — | 2026-12-05T03:30:52.801Z | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/space | 200 | 0 | 2026-12-05T03:30:52.801Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/invites | 200 | 0 | — | false | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/invites | 200 | 0 | 2026-12-05T03:31:16.982Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/invites | 202 | — | 2026-12-05T03:31:17.003Z | false | 15 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/invites/missing | 204 | — | — | — | 52 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/lists | 201 | — | 2026-12-05T03:31:20.042Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/lists/cmx9uvhbd0d5aigbs30g9vqq9 | 200 | — | 2026-12-05T03:31:20.042Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/lists/cmx9uvhbd0d5aigbs30g9vqq9/items | 201 | — | 2026-12-05T03:31:21.266Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/lists/cmx9uvhbd0d5aigbs30g9vqq9/items/cmx9uvi9e0d5cigbsl43fdy4f | 200 | — | 2026-12-05T03:31:21.266Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/notes | 201 | — | 2026-12-05T03:31:22.474Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/notes/cmx9uvj6y0d5eigbs7f2hogyv | 200 | — | 2026-12-05T03:31:22.474Z | false | 23 | pass | pass |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/reminders | 201 | — | 2026-12-05T03:31:23.682Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/reminders/cmx9uvk4h0d5gigbspa3k9kdw | 200 | — | 2026-12-05T03:31:23.682Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:31:25.484Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/devices/cmx9uvlik0d5higbsxyfisqai | 200 | — | 2026-12-05T03:30:52.801Z | false | 40 | pass | pass |
| GET /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/household | 200 | — | 2026-12-05T03:31:23.682Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/household | 200 | — | 2026-12-05T03:31:23.682Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/household | 200 | 1 | 2026-12-05T03:31:23.682Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/agenda | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/agenda | 200 | 0 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/agenda | 200 | 0 | 2026-12-05T03:31:39.464Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9uvlik0d5higbsxyfisqai/household/actions | 200 | — | — | false | 35 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/devices/cmx9uvlik0d5higbsxyfisqai | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-05T03:31:46.164Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-05T03:31:52.200Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:31:52.241Z | false | 53 | pass | pass |
| DELETE /api/v1/me/parcels/77b31e53-928e-44f4-bd04-f74648989232 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-05T03:31:58.894Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-05T03:32:04.973Z | false | 3034 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:32:05.007Z | false | 113 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 43 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/calendars/connections/410622d9-1d78-4433-bc6a-c5b7d7551d35 | 200 | — | 2026-12-05T03:32:05.007Z | false | 244 | pass | pass |
| POST /api/v1/me/calendars/connections/410622d9-1d78-4433-bc6a-c5b7d7551d35/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 72 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 286 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/410622d9-1d78-4433-bc6a-c5b7d7551d35 | 204 | — | — | — | 99 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/lists/cmx9uvhbd0d5aigbs30g9vqq9/items/cmx9uvi9e0d5cigbsl43fdy4f | 204 | — | — | — | 274 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/lists/cmx9uvhbd0d5aigbs30g9vqq9 | 204 | — | — | — | 320 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/notes/cmx9uvj6y0d5eigbs7f2hogyv | 204 | — | — | — | 492 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi/reminders/cmx9uvk4h0d5gigbspa3k9kdw | 204 | — | — | — | 101 | pass | pass |
| DELETE /api/v1/households/cmx9uuwao0d58igbsxo49r8mi | 204 | — | — | — | 236 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 3103 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 3114 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-05T03:32:30.443Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 112 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 3105 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 3087 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 77 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 3126 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 3101 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 95 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 3099 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 3128 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 161 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 3156 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 3148 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-05T03:33:01.897Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-05T03:33:07.944Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-05T03:33:26.072Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-05T03:33:26.077Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-05T03:33:38.128Z | false | 3007 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 24 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-05T03:33:50.872Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-05T03:33:56.923Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-05T03:34:02.991Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-05T03:34:09.066Z | false | 3006 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 33 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 2 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:34:09.089Z | false | 24 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:34:09.089Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T03:34:09.089Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/e63d9603-ee13-4fb8-83b7-67c15f66a26c | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:34:22.454Z | false | 25 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:34:22.454Z | false | 6 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:34:22.454Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:34:22.454Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9uze2e0d6digbsxruzky20/label | 200 | — | — | false | 79 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 19 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 3158 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T03:09:35.623Z | false | 3177 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ul9440d3xigbskhch1x5c | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ul9440d3xigbskhch1x5c | 200 | — | — | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ul9440d3xigbskhch1x5c | 200 | — | 2026-12-05T03:34:28.578Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-2dbe22ad898ed427b25b | 200 | 1 | 2026-12-05T03:33:20.019Z | false | 157 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-2dbe22ad898ed427b25b | 200 | 1 | 2026-12-05T03:33:20.019Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-2dbe22ad898ed427b25b | 200 | 1 | 2026-12-05T03:33:20.019Z | false | 3311 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/admin/users/cmx9uy1w30004igs4cyq07j5s | 200 | — | 2026-12-05T03:33:20.019Z | false | 726 | pass | pass |
| PATCH /api/v1/admin/users/cmx9uy1w30004igs4cyq07j5s | 200 | — | 2026-12-05T03:33:20.019Z | false | 299 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 169 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 3188 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-05T03:34:54.953Z | false | 3042 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 137 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T23:09:34.687Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T23:09:34.687Z | false | 3080 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 93 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 3111 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T03:09:34.682Z | false | 3061 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 17 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:18:23.517Z | false | 91 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:18:23.517Z | false | 3120 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:18:23.517Z | false | 3036 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:35:13.772Z | false | 24 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-05T03:35:13.785Z | false | 26 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-05T03:35:13.785Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-05T03:35:13.785Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9ul9440d3xigbskhch1x5c | 200 | 50 | 2026-12-05T03:35:19.863Z | false | 19 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9ul9440d3xigbskhch1x5c | 200 | 50 | 2026-12-05T03:35:22.890Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9ul9440d3xigbskhch1x5c | 200 | 50 | 2026-12-05T03:35:25.915Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 3091 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-05T03:35:32.072Z | false | 3034 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:35:32.096Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-05T03:18:16.781Z | false | 17 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-05T03:18:16.781Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-05T03:18:16.781Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:35:39.425Z | false | 23 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9v11gg0d8oigbsuophgzqt | 200 | — | 2026-12-05T03:35:39.425Z | false | 86 | pass | pass |
| GET /api/v1/admin/experiments/cmx9v11gg0d8oigbsuophgzqt/results | 200 | 0 | 2026-12-05T03:35:39.425Z | false | 25 | pass | pass |
| GET /api/v1/admin/experiments/cmx9v11gg0d8oigbsuophgzqt/results | 200 | 0 | 2026-12-05T03:35:39.425Z | false | 3099 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/experiments/cmx9v11gg0d8oigbsuophgzqt/results | 200 | 0 | 2026-12-05T03:35:39.425Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-05T03:35:52.307Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/experiments/cmx9v11gg0d8oigbsuophgzqt/events | 202 | — | — | false | 19 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/experiments | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/experiments | 200 | 0 | — | false | 3036 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/experiments | 200 | 0 | 2026-12-05T03:35:58.436Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/experiments/cmx9v11gg0d8oigbsuophgzqt/events | 202 | — | — | false | 22 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:36:04.534Z | false | 36 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/releases?version=0.0.0-audit.probe016062dc1f55994d | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/releases?version=0.0.0-audit.probe016062dc1f55994d | 200 | 0 | — | false | 3035 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/releases?version=0.0.0-audit.probe016062dc1f55994d | 200 | 0 | 2026-12-05T03:36:10.712Z | false | 3082 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/releases/cmx9v1kum0d8zigbs631ujqyy/seen | 404 | — | — | — | 18 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 3026 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/translations | 200 | 0 | — | false | 28 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-05T03:19:32.933Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 15 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-05T03:19:32.933Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/narration | 200 | — | — | false | 35 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 3013 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3016 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/coverage | 404 | — | — | — | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3014 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/story-summary | 404 | — | — | — | 30 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 21 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:36:50.837Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:18:23.517Z | false | 28 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:18:23.517Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:18:23.517Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-05T03:18:23.942Z | false | 27 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-05T03:18:23.942Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-05T03:18:23.942Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:37:09.073Z | false | 16 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/analytics-settings | 200 | — | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/analytics-settings | 200 | — | 2026-12-05T03:33:38.146Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/feedback | 201 | — | 2026-12-05T03:37:15.762Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/feature-flags | 200 | 49 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/feature-flags | 200 | 49 | 2026-12-05T03:37:12.113Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9ul9440d3xigbskhch1x5c&paired=true&online=true | 200 | 1 | 2026-12-05T03:37:21.825Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9ul9440d3xigbskhch1x5c&paired=true&online=true | 200 | 1 | 2026-12-05T03:37:21.825Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9ul9440d3xigbskhch1x5c&paired=true&online=true | 200 | 1 | 2026-12-05T03:37:21.825Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip | 200 | — | 2026-12-05T03:37:21.825Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip | 200 | — | 2026-12-05T03:37:21.825Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip | 200 | — | 2026-12-05T03:37:21.825Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:37:33.978Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9v3hui0da2igbsxjh639q9 | 200 | — | 2026-12-05T03:37:33.978Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9v0vsv0d8figbsu51s9jip | 200 | 1 | 2026-12-05T03:37:33.978Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9v0vsv0d8figbsu51s9jip | 200 | 1 | 2026-12-05T03:37:33.978Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9v0vsv0d8figbsu51s9jip | 200 | 1 | 2026-12-05T03:37:33.978Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9v3hui0da2igbsxjh639q9 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:37:41.265Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:37:41.265Z | false | 12 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:37:41.265Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T03:37:41.265Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/broadcasts | 200 | 1 | 2026-12-05T03:37:41.265Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/broadcasts | 200 | 1 | 2026-12-05T03:37:41.265Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/broadcasts | 200 | 1 | 2026-12-05T03:37:41.265Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9v3ngx0dagigbsjsg97kw4 | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9uy1w90005igs43an2rr7c | 200 | — | 2026-12-05T03:37:54.032Z | false | 20 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:37:54.032Z | false | 16 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:37:54.032Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T03:37:54.032Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9uy1w90005igs43an2rr7c | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:37:15.762Z | false | 32 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:37:15.762Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T03:37:15.762Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9uy1wg0007igs4xgws71gk | 200 | — | 2026-12-05T03:33:20.032Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9v0vsv0d8figbsu51s9jip/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9v0vsv0d8figbsu51s9jip/log-consents | 200 | 0 | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/devices/cmx9v0vsv0d8figbsu51s9jip/log-consents | 200 | 0 | 2026-12-05T03:38:12.273Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/devices/cmx9v0vsv0d8figbsu51s9jip/log-consents | 201 | — | 2026-12-05T03:38:12.291Z | false | 13 | pass | pass |
| POST /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 202 | — | 2026-12-05T03:38:12.900Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests/cmx9v4bvo0dbcigbs3v2s2jh4/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests/cmx9v4bvo0dbcigbs3v2s2jh4 | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests/cmx9v4bvo0dbcigbs3v2s2jh4 | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9v0vsv0d8figbsu51s9jip/log-requests/cmx9v4bvo0dbcigbs3v2s2jh4 | 200 | 1 | 2026-12-05T03:38:12.900Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/devices/cmx9v0vsv0d8figbsu51s9jip/log-consents/cmx9v4beq0db8igbsqb1zvkq7 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 73 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 3061 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 3168 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 24 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-05T03:38:43.680Z | false | 3034 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 3027 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3004 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-05T03:38:55.806Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 15 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-05T03:39:01.877Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-05T03:39:07.912Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-05T03:19:30.358Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-05T03:39:19.998Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-05T03:39:26.033Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 92 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 84 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 59 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 50 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 46 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-05T03:39:38.822Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 468 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 3377 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-05T03:39:46.123Z | false | 3439 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:39:53.400Z | — | 18 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:39:55.227Z | false | 27 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:39:55.238Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:39:58.247Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:40:01.262Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/images/ca23afb6-a248-4240-8103-70ff76a61c43 | 200 | — | 2026-12-05T03:40:01.280Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/ca23afb6-a248-4240-8103-70ff76a61c43/url | 200 | — | 2026-12-05T03:40:01.280Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=ca23afb6-a248-4240-8103-70ff76a61c43&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 3015 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=ca23afb6-a248-4240-8103-70ff76a61c43&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:40:01.280Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=ca23afb6-a248-4240-8103-70ff76a61c43&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:40:01.280Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/img/info?assetId=ca23afb6-a248-4240-8103-70ff76a61c43&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:40:01.280Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/images/ca23afb6-a248-4240-8103-70ff76a61c43/url | 200 | — | 2026-12-05T03:40:01.280Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=ca23afb6-a248-4240-8103-70ff76a61c43&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 3031 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/images | 200 | 1 | 2026-12-05T03:40:14.030Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/images | 200 | 1 | 2026-12-05T03:40:17.055Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/images | 200 | 1 | 2026-12-05T03:40:20.073Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/images/ca23afb6-a248-4240-8103-70ff76a61c43/url | 200 | — | 2026-12-05T03:40:01.280Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/ca23afb6-a248-4240-8103-70ff76a61c43 | 204 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:40:21.295Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/status | 200 | — | 2026-12-05T03:39:53.400Z | — | 9 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/status | 200 | — | 2026-12-05T03:39:53.400Z | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/status | 200 | — | 2026-12-05T03:39:53.400Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:39:53.400Z | false | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:39:53.400Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:39:53.400Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/devices/cmx9v6hfc0dbtigbs0n8jmc8c | 200 | — | 2026-12-05T03:39:53.400Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/display-settings | 200 | 11 | — | — | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/display-settings | 200 | 11 | 2026-12-05T03:39:54.604Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/display-settings | 200 | 11 | — | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/feed | 200 | 87 | 2026-12-05T03:40:39.512Z | false | 573 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/feed | 200 | 87 | 2026-12-05T03:40:43.098Z | false | 3716 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/feed | 200 | 87 | 2026-12-05T03:40:43.098Z | false | 3468 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/events | 202 | — | — | — | 103 | pass | pass |
| POST /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:40:48.029Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:40:48.029Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T03:40:48.029Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/actions | 201 | — | 2026-12-05T03:40:54.102Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/actions | 200 | 1 | 2026-12-05T03:40:54.102Z | false | 6 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/actions | 200 | 1 | 2026-12-05T03:40:54.102Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/actions | 200 | 1 | 2026-12-05T03:40:54.102Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/actions/cmx9v7s9h0dc3igbswnt0lupa/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/update?version=7.0.0&channel=stable | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9v6hfc0dbtigbs0n8jmc8c/update?version=7.0.0&channel=stable | 200 | — | 2026-12-05T03:41:06.214Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 13 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 3043 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T03:09:34.064Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T03:09:34.064Z | — | 16 | pass | pass · Unchanged active state. |
| GET /api/v1/s/xBU15bYMxJtO | 302 | — | — | — | 3038 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3019 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 43 | pass | pass · Selected slow state; native response. |
| DELETE /api/v1/me/devices/cmx9v6hfc0dbtigbs0n8jmc8c | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 11 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 315 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 305 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 324 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 514 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:19:32.933Z | true | 33 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:19:32.933Z | true | 3038 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-05T03:19:32.933Z | true | 3044 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | true | 38 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | — | true | 3035 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=et | 200 | 4 | 2026-12-05T03:09:33.242Z | true | 3049 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | true | 34 | pass | pass |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | — | true | 3032 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/cmx9u3gqd005uigbsjbqjor8h/briefing?language=en | 200 | 4 | 2026-12-05T03:09:33.242Z | true | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:19:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:19:00.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T03:19:00.000Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:19:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:19:00.000Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T03:19:00.000Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 3030 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 3072 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 107 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 3085 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-05T03:19:17.484Z | false | 3084 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 36 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 3039 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-05T03:19:16.854Z | false | 3058 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 21 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 3034 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-05T03:19:18.069Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 44 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 3045 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-05T03:19:16.854Z | false | 3056 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:59:16.573Z | false | 38 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:59:16.573Z | false | 3034 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T02:59:16.573Z | false | 3044 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-05T03:19:16.854Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-05T03:11:35.910Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 15 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 3025 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:09:33.246Z | false | 11 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-05T03:09:33.239Z | false | 3012 | pass | pass · Validated typed selected-state frame. |

Passed 839/839. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
