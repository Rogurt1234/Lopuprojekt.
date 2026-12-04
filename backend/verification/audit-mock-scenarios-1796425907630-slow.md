# Isolated mock backend endpoint audit (mock-scenarios-1796425907630-slow)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 54 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 13 | — | — | 12 | pass | pass |
| GET /api/v1/health | 200 | 13 | — | — | 9 | pass | pass · Selected slow state; native response. |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 362 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 3186 | pass | pass · Selected slow state; native response. |
| GET /api/v1/dashboard | 200 | 24 | 2026-12-04T23:20:48.267Z | false | 3316 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/map/basemap | 200 | — | 2026-12-03T00:00:00.000Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/map/style.json | 200 | 3 | 2026-12-04T23:21:00.426Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/demo/catalog | 401 | — | — | — | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/login | 200 | — | — | — | 323 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:20:35.875Z | false | 19 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:20:35.875Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-04T23:20:35.875Z | false | 3036 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/logout | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:21:12.912Z | false | 15 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:21:12.912Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:21:12.912Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/sources | 200 | 24 | 2026-12-04T23:21:25.001Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/cities | 200 | 15 | 2026-12-04T23:21:31.030Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | 2026-12-04T23:21:37.061Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:20:22.135Z | false | 13 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:20:22.135Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-04T23:20:22.135Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:20:22.135Z | false | 11 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:20:22.135Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T23:20:22.135Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 11 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 33 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 3038 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 3048 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 3038 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 3037 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/window?hours=3 | 200 | — | 2026-12-04T23:22:13.546Z | false | 3040 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | 2026-12-04T23:20:20.306Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | 2026-12-04T23:22:25.628Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:20:18.339Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:20:18.339Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-04T23:20:18.339Z | false | 3033 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:20:22.135Z | false | 35 | pass | pass |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:20:22.135Z | false | 3044 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories | 200 | 4 | 2026-12-04T23:20:22.135Z | false | 3058 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 13 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/trending | 200 | 20 | 2026-12-04T23:22:55.938Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:20:18.339Z | false | 39 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:20:18.339Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T23:20:18.339Z | false | 3043 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/appliances | 200 | 5 | 2026-12-04T23:23:08.094Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 64 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 3042 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | 2026-12-04T23:20:19.752Z | false | 3041 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 3039 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/stats?period=week | 200 | — | 2026-12-04T23:23:20.373Z | false | 3050 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 4 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T23:23:38.503Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | 2026-12-04T23:20:33.147Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | 2026-12-04T23:20:19.710Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 108 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 3128 | pass | pass · Selected slow state; native response. |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 3112 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/push/key | 200 | — | 2026-12-04T23:24:02.993Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/auth/register | 201 | — | — | — | 394 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 343 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/auth/me | 200 | — | 2026-12-04T23:24:09.976Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/preferences | 200 | 24 | 2026-12-04T23:24:16.030Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:20:22.135Z | — | 8 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:20:22.135Z | — | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T23:20:22.135Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:24:23.345Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:24:23.345Z | — | 5 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:24:23.345Z | — | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:24:23.345Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:24:29.564Z | false | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:24:29.564Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:24:29.564Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/notifications/cmx9m21h70001igpw3kxncwl0 | 200 | — | 2026-12-04T23:24:29.564Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9m1wog0d2vig98v4welxqu | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/portfolio | 200 | 1 | 2026-12-04T23:24:44.243Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/portfolio/cmx9m284l0d2xig98n3u6gpqu | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9m284l0d2xig98n3u6gpqu | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/stops | 200 | 1 | 2026-12-04T23:24:51.526Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 213 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 3161 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 3223 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:24:58.226Z | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:24:58.226Z | — | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:24:58.226Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:20:18.339Z | false | 22 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:20:18.339Z | false | 3031 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T23:20:18.339Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/history | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:25:11.000Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:25:11.000Z | — | 6 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:25:11.000Z | — | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:25:11.000Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/news-filters/cmx9m2xg80d31ig98piy5wscg | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-04T23:19:42.811Z | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-04T23:19:42.811Z | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/jobs | 200 | 8 | 2026-12-04T23:19:42.811Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-04T23:19:42.811Z | false | 21 | pass | pass |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-04T23:19:42.811Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/status | 200 | 8 | 2026-12-04T23:19:42.811Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/dead-letters | 200 | 1 | 2026-12-04T23:25:35.238Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:20:33.644Z | true | 69 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:20:33.644Z | true | 3072 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feeds | 200 | 29 | 2026-12-04T23:20:33.644Z | true | 3088 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers | 200 | 11 | 2026-12-04T23:25:47.546Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 11 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 11 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 10 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:20:33.011Z | false | 9 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:20:33.011Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-04T23:20:33.011Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 3025 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-04T22:20:32.361Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | 2026-12-04T23:20:32.361Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:20:32.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:20:32.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:20:32.000Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:20:32.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:20:32.000Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:20:32.000Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 15 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 3039 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/baltic/ships | 200 | 1 | 2026-12-04T23:20:32.361Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:20:32.361Z | false | 56 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T23:20:32.361Z | false | 3065 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T23:20:32.361Z | false | 3100 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:20:33.664Z | false | 75 | pass | pass |
| GET /api/v1/countries/EE | 200 | 3 | 2026-12-04T23:20:33.664Z | false | 3074 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-04T23:20:33.664Z | false | 3109 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:20:22.135Z | false | 23 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:20:22.135Z | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-04T23:20:22.135Z | false | 3040 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 12 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/status | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/status | 200 | — | 2026-12-04T23:20:33.147Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/ferries | 200 | 1 | 2026-12-05 | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/airport?direction=departures | 200 | 1 | 2026-12-05 | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/airport?direction=arrivals | 200 | 1 | 2026-12-05 | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:20:33.147Z | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:20:33.147Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/transport/roads | 200 | 1 | 2026-12-04T23:20:33.147Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 3010 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:15:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:15:00.000Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:15:00.000Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:20:33.147Z | false | 14 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:20:33.147Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T01:20:33.147Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/calendar/holidays?language=ru | 200 | 12 | 2026-12-26 | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:20:32.361Z | false | 10 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:20:32.361Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T23:20:32.361Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:20:32.361Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:20:32.361Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/predictions | 200 | 1 | 2026-12-04T23:20:32.361Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | 2026-12-04T23:20:32.620Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | 2026-12-04T23:20:32.635Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:20:22.135Z | false | 14 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:20:22.135Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 1 | 2026-11-30T23:20:22.135Z | false | 3027 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/weather/radar/tiles/1796426400/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:29:31.953Z | — | 22 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:29:31.953Z | false | 6 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:29:31.953Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:29:31.953Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:29:31.953Z | — | 22 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9m8isw0d3rig98vgo0bs5q | 200 | — | 2026-12-04T23:29:31.953Z | — | 21 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:29:38.677Z | false | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:29:38.677Z | false | 3007 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:29:38.677Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/notifications/cmx9m8nzp0003igpw0lvwh5ls/read | 200 | — | 2026-12-04T23:29:38.677Z | — | 28 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:29:38.677Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 278 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 3041 | pass | pass · Validated typed selected-state frame. |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:29:48.468Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9m8vjo0d3tig983zlq48dz | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:29:49.679Z | — | 24 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations | 200 | 0 | 2026-12-04T23:29:56.941Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:30:02.981Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3006 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | 2026-12-04T23:30:09.020Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/indoor | 200 | 0 | 2026-12-04T23:30:15.062Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/shelly | 200 | 0 | 2026-12-04T23:30:21.096Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations | 200 | 0 | 2026-12-04T23:30:27.132Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/savings | 200 | 0 | 2026-12-04T23:30:33.183Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:30:33.219Z | false | 39 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:30:33.813Z | false | 28 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/400e3f56-7a61-4932-a50e-7cf0b5d6e610 | 200 | 0 | 2026-12-04T23:30:33.806Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/shelly/400e3f56-7a61-4932-a50e-7cf0b5d6e610 | 200 | 0 | 2026-12-04T23:30:33.806Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/shelly/400e3f56-7a61-4932-a50e-7cf0b5d6e610 | 200 | 0 | 2026-12-04T23:30:33.806Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/integrations/actions/d9783417-b372-4aa2-8c52-3846e6274b61 | 200 | — | 2026-12-04T23:30:33.219Z | false | 6 | pass | pass · Queued; no hardware observation. |
| GET /api/v1/me/integrations/actions/d9783417-b372-4aa2-8c52-3846e6274b61 | 200 | — | 2026-12-04T23:30:33.219Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/integrations/actions/d9783417-b372-4aa2-8c52-3846e6274b61 | 200 | — | 2026-12-04T23:30:33.219Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/400e3f56-7a61-4932-a50e-7cf0b5d6e610/switch | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3017 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3012 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3009 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/home | 200 | — | 2026-12-04T23:30:33.806Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/home | 200 | — | 2026-12-04T23:30:33.806Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/home | 200 | 2 | 2026-12-04T23:30:33.806Z | false | 3041 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/home/actions | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:31:12.599Z | false | 17 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9m8wha0d3uig982cc3v58a/home-commands/audit-missing/result | 404 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/400e3f56-7a61-4932-a50e-7cf0b5d6e610 | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:31:15.621Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:31:15.621Z | false | 6 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:31:15.621Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:31:15.621Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta | 200 | 0 | 2026-12-04T23:31:15.621Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta | 200 | 0 | 2026-12-04T23:31:15.621Z | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta | 200 | 1 | 2026-12-04T23:31:15.621Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/households/cmx9maqsk0d3wig98gswp0lta | 200 | — | 2026-12-04T23:31:15.621Z | false | 24 | pass | pass |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta/space | 200 | — | 2026-12-04T23:31:15.621Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta/space | 200 | — | 2026-12-04T23:31:15.621Z | false | 3008 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta/space | 200 | 0 | 2026-12-04T23:31:15.621Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta/invites | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta/invites | 200 | 0 | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/households/cmx9maqsk0d3wig98gswp0lta/invites | 200 | 0 | 2026-12-04T23:31:39.808Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/invites | 202 | — | 2026-12-04T23:31:39.829Z | false | 17 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/transfer | 400 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/lists | 201 | — | 2026-12-04T23:31:42.858Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9maqsk0d3wig98gswp0lta/lists/cmx9mbbt60d3yig98tvcg32ya | 200 | — | 2026-12-04T23:31:42.858Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/lists/cmx9mbbt60d3yig98tvcg32ya/items | 201 | — | 2026-12-04T23:31:44.069Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9maqsk0d3wig98gswp0lta/lists/cmx9mbbt60d3yig98tvcg32ya/items/cmx9mbcqs0d40ig98kpmua0nm | 200 | — | 2026-12-04T23:31:44.069Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/notes | 201 | — | 2026-12-04T23:31:45.294Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9maqsk0d3wig98gswp0lta/notes/cmx9mbdot0d42ig98wjjv10mj | 200 | — | 2026-12-04T23:31:45.294Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/reminders | 201 | — | 2026-12-04T23:31:46.505Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9maqsk0d3wig98gswp0lta/reminders/cmx9mbemh0d44ig98xcabf5v2 | 200 | — | 2026-12-04T23:31:46.505Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9maqsk0d3wig98gswp0lta/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:31:48.333Z | — | 26 | pass | pass |
| PUT /api/v1/households/cmx9maqsk0d3wig98gswp0lta/devices/cmx9mbg190d45ig98yxhnnwax | 200 | — | 2026-12-04T23:31:15.621Z | false | 40 | pass | pass |
| GET /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/household | 200 | — | 2026-12-04T23:31:46.505Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/household | 200 | — | 2026-12-04T23:31:46.505Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/household | 200 | 1 | 2026-12-04T23:31:46.505Z | false | 3034 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/agenda | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/agenda | 200 | 0 | — | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/agenda | 200 | 0 | 2026-12-04T23:32:02.343Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mbg190d45ig98yxhnnwax/household/actions | 200 | — | — | false | 44 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/devices/cmx9mbg190d45ig98yxhnnwax | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/parcels/carriers | 200 | 3 | 2026-12-04T23:32:09.032Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/parcels | 200 | 0 | 2026-12-04T23:32:15.065Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:32:15.092Z | false | 51 | pass | pass |
| DELETE /api/v1/me/parcels/533f2560-bf36-458c-adbf-ba916ce29e69 | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/calendars/connections | 200 | 0 | 2026-12-04T23:32:21.759Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/agenda | 200 | 0 | 2026-12-04T23:32:27.809Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:32:27.823Z | false | 57 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 31 | pass | pass |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/calendars/connections/f806114f-341a-4fa6-8009-71d2aef9a2ba | 200 | — | 2026-12-04T23:32:27.823Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/f806114f-341a-4fa6-8009-71d2aef9a2ba/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 11 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/f806114f-341a-4fa6-8009-71d2aef9a2ba | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/lists/cmx9mbbt60d3yig98tvcg32ya/items/cmx9mbcqs0d40ig98kpmua0nm | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/lists/cmx9mbbt60d3yig98tvcg32ya | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/notes/cmx9mbdot0d42ig98wjjv10mj | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta/reminders/cmx9mbemh0d44ig98xcabf5v2 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9maqsk0d3wig98gswp0lta | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 86 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 3090 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 3098 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | 2026-12-04T23:32:52.972Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 85 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 3099 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 3106 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 82 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 3090 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 3095 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 78 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 3095 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 3098 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 141 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 3202 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 3168 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/forecast | 200 | 0 | 2026-12-04T23:33:24.376Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/forecast-settings | 200 | — | 2026-12-04T23:33:30.402Z | false | 3011 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3014 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/admin-access | 200 | — | 2026-12-04T23:33:48.555Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/feature-flags | 200 | 49 | 2026-12-04T23:33:48.560Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/analytics-settings | 200 | — | 2026-12-04T23:34:00.626Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 16 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 30 | pass | pass |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 3036 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/email-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/email-settings | 200 | — | 2026-12-04T23:34:13.389Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/push-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/push-settings | 200 | — | 2026-12-04T23:34:19.431Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 3005 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/push-subscriptions | 200 | 0 | 2026-12-04T23:34:25.494Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 2 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | 2026-12-04T23:34:31.577Z | false | 3013 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:34:31.600Z | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:34:31.600Z | false | 3027 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-04T23:34:31.600Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/email/suppressions/76a3dfb9-d6c0-44ac-a399-cd131086e48a | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:34:44.970Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:34:44.970Z | false | 6 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:34:44.970Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:34:44.970Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/admin/feedback/cmx9mf8bu0d51ig98ynzcgttn/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 13 | pass | pass |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-04T23:12:06.244Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9m1h9e0d2tig98ky0ibl1u | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9m1h9e0d2tig98ky0ibl1u | 200 | — | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9m1h9e0d2tig98ky0ibl1u | 200 | — | 2026-12-04T23:34:51.044Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/users?search=admin-audit-target-47de3fb346869d61e4ee | 200 | 1 | 2026-12-04T23:33:42.505Z | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-47de3fb346869d61e4ee | 200 | 1 | 2026-12-04T23:33:42.505Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/users?search=admin-audit-target-47de3fb346869d61e4ee | 200 | 1 | 2026-12-04T23:33:42.505Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/admin/users/cmx9mdw4p0004igpw1hz2hhtz | 200 | — | 2026-12-04T23:33:42.505Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx9mdw4p0004igpw1hz2hhtz | 200 | — | 2026-12-04T23:33:42.505Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 65 | — | false | 3027 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-sources | 200 | 50 | 2026-12-04T23:35:15.950Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 40 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 69 | 2026-12-04T19:12:05.396Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-quality | 200 | 50 | 2026-12-04T19:12:05.396Z | false | 3032 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 10 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 3026 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-04T23:12:05.391Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:19:42.811Z | false | 15 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:19:42.811Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:19:42.811Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:35:34.203Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-04T23:35:34.214Z | false | 22 | pass | pass |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-04T23:35:34.214Z | false | 3032 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-04T23:35:34.214Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/audit-log?actorId=cmx9m1h9e0d2tig98ky0ibl1u | 200 | 50 | 2026-12-04T23:35:40.292Z | false | 12 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9m1h9e0d2tig98ky0ibl1u | 200 | 50 | 2026-12-04T23:35:43.305Z | false | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/audit-log?actorId=cmx9m1h9e0d2tig98ky0ibl1u | 200 | 50 | 2026-12-04T23:35:46.331Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | 2026-12-04T23:35:52.390Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:35:52.403Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-04T23:19:36.143Z | false | 11 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-04T23:19:36.143Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/experiments | 200 | 5 | 2026-12-04T23:19:36.143Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:35:59.713Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9mgu010d7cig98257nxt7l | 200 | — | 2026-12-04T23:35:59.713Z | false | 30 | pass | pass |
| GET /api/v1/admin/experiments/cmx9mgu010d7cig98257nxt7l/results | 200 | 0 | 2026-12-04T23:35:59.713Z | false | 26 | pass | pass |
| GET /api/v1/admin/experiments/cmx9mgu010d7cig98257nxt7l/results | 200 | 0 | 2026-12-04T23:35:59.713Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/experiments/cmx9mgu010d7cig98257nxt7l/results | 200 | 0 | 2026-12-04T23:35:59.713Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/experiments | 200 | 0 | 2026-12-04T23:36:12.459Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/experiments/cmx9mgu010d7cig98257nxt7l/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/experiments | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/experiments | 200 | 0 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/experiments | 200 | 0 | 2026-12-04T23:36:18.526Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/experiments/cmx9mgu010d7cig98257nxt7l/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 3014 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:36:24.607Z | false | 20 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/releases?version=0.0.0-audit.probeb60c83f7beec7a11 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/releases?version=0.0.0-audit.probeb60c83f7beec7a11 | 200 | 0 | — | false | 3013 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/releases?version=0.0.0-audit.probeb60c83f7beec7a11 | 200 | 0 | 2026-12-04T23:36:30.688Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/releases/cmx9mhd840d7nig98iusa8z8v/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/translations | 200 | 0 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | 2026-12-04T23:20:33.664Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | 2026-12-04T23:20:33.664Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/narration | 200 | — | — | false | 28 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 4 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 3008 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/coverage | 404 | — | — | — | 20 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/reference/coverage-regions | 200 | 50 | 2026-12-04T04:48:27.108Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 3011 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/story-summary | 404 | — | — | — | 25 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:37:07.742Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:19:42.811Z | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:19:42.811Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:19:42.811Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-04T23:19:43.156Z | false | 20 | pass | pass |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-04T23:19:43.156Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 9 | 2026-12-04T23:19:43.156Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:37:25.956Z | false | 21 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/analytics-settings | 200 | — | — | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/analytics-settings | 200 | — | 2026-12-04T23:34:00.650Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/feedback | 201 | — | 2026-12-04T23:37:32.650Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/feature-flags | 200 | 49 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/feature-flags | 200 | 49 | 2026-12-04T23:37:32.025Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9m1h9e0d2tig98ky0ibl1u&paired=true&online=true | 200 | 1 | 2026-12-04T23:37:38.700Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9m1h9e0d2tig98ky0ibl1u&paired=true&online=true | 200 | 1 | 2026-12-04T23:37:38.700Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices?ownerId=cmx9m1h9e0d2tig98ky0ibl1u&paired=true&online=true | 200 | 1 | 2026-12-04T23:37:38.700Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix | 200 | — | 2026-12-04T23:37:38.700Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix | 200 | — | 2026-12-04T23:37:38.700Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix | 200 | — | 2026-12-04T23:37:38.700Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:37:50.853Z | false | 16 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9mj7r90d8qig98p2ncgc5o | 200 | — | 2026-12-04T23:37:50.853Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9mgocz0d73ig98xk0p5gix | 200 | 1 | 2026-12-04T23:37:50.853Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9mgocz0d73ig98xk0p5gix | 200 | 1 | 2026-12-04T23:37:50.853Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9mgocz0d73ig98xk0p5gix | 200 | 1 | 2026-12-04T23:37:50.853Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/feature-flags/cmx9mj7r90d8qig98p2ncgc5o | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:37:58.143Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:37:58.143Z | false | 12 | pass | pass |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:37:58.143Z | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-04T23:37:58.143Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/broadcasts | 200 | 1 | 2026-12-04T23:37:58.143Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/broadcasts | 200 | 1 | 2026-12-04T23:37:58.143Z | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/broadcasts | 200 | 1 | 2026-12-04T23:37:58.143Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/broadcasts/cmx9mjddr0d94ig981mi86d3b | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9mdw4w0005igpwqcw1mgdq | 200 | — | 2026-12-04T23:38:10.871Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:38:10.871Z | false | 16 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:38:10.871Z | false | 3018 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-04T23:38:10.871Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/admin/curated-stories/cmx9mdw4w0005igpwqcw1mgdq | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:37:32.650Z | false | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:37:32.650Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-04T23:37:32.650Z | false | 3022 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/admin/feedback/cmx9mdw510007igpw26sdsm8p | 200 | — | 2026-12-04T23:33:42.517Z | false | 16 | pass | pass |
| GET /api/v1/me/devices/cmx9mgocz0d73ig98xk0p5gix/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/devices/cmx9mgocz0d73ig98xk0p5gix/log-consents | 200 | 0 | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/devices/cmx9mgocz0d73ig98xk0p5gix/log-consents | 200 | 0 | 2026-12-04T23:38:29.064Z | false | 3016 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/me/devices/cmx9mgocz0d73ig98xk0p5gix/log-consents | 201 | — | 2026-12-04T23:38:29.073Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 202 | — | 2026-12-04T23:38:29.697Z | false | 32 | pass | pass |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 3029 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests/cmx9mk1q80da0ig981hrnjytc/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests/cmx9mk1q80da0ig981hrnjytc | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests/cmx9mk1q80da0ig981hrnjytc | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 3029 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices/cmx9mgocz0d73ig98xk0p5gix/log-requests/cmx9mk1q80da0ig981hrnjytc | 200 | 1 | 2026-12-04T23:38:29.697Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| DELETE /api/v1/me/devices/cmx9mgocz0d73ig98xk0p5gix/log-consents/cmx9mk18x0d9wig985zyq8ipl | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 35 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 3035 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 3171 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 21 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/news | 200 | 13 | 2026-12-04T23:39:00.408Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/energy | 200 | 3 | 2026-11-30T17:00:00.000Z | false | 3024 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 3004 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/markets/presets | 200 | 7 | 2026-12-04T23:39:12.500Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/catalog/map | 200 | 11 | 2026-12-04T23:39:18.551Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/presets | 200 | 6 | 2026-12-04T23:39:24.592Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/chokepoints | 200 | 8 | 2026-12-04T23:20:32.361Z | false | 3025 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 3020 | pass | pass · Selected slow state; native response. |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | 2026-12-04T23:39:36.695Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 3022 | pass | pass · Selected slow state; native response. |
| GET /api/v1/onboarding | 200 | — | 2026-12-04T23:39:42.739Z | false | 3012 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 38 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 33 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/energy-settings | 200 | — | 2026-12-04T23:39:55.447Z | false | 3008 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 437 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 3431 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/monthly-estimate | 200 | — | 2026-12-04T23:40:02.729Z | false | 3388 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 3015 | pass | pass · Selected slow state; native response. |
| GET /api/v1/electricity/tariffs | 200 | 5 | 2026-11-30T17:00:00.000Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 11 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:40:10.025Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/status | 200 | — | 2026-12-04T23:40:10.025Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/status | 200 | — | 2026-12-04T23:40:10.025Z | — | 3012 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/status | 200 | — | 2026-12-04T23:40:10.025Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:40:10.025Z | false | 5 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:40:10.025Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:40:10.025Z | false | 3019 | pass | pass · Selected slow state; canonical response. |
| PATCH /api/v1/me/devices/cmx9mm7540dahig9814mymjjn | 200 | — | 2026-12-04T23:40:10.025Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/display-settings | 200 | 11 | — | — | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/display-settings | 200 | 11 | 2026-12-04T23:40:11.239Z | false | 3020 | pass | pass · Selected slow state; canonical response. |
| PUT /api/v1/devices/cmx9mm7540dahig9814mymjjn/display-settings | 200 | 11 | — | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/feed | 200 | 87 | 2026-12-04T23:40:29.438Z | false | 678 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/feed | 200 | 87 | 2026-12-04T23:40:33.118Z | false | 3746 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/feed | 200 | 87 | 2026-12-04T23:40:33.118Z | false | 3421 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mm7540dahig9814mymjjn/events | 202 | — | — | — | 100 | pass | pass |
| POST /api/v1/devices/cmx9mm7540dahig9814mymjjn/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:40:38.031Z | false | 11 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:40:38.031Z | false | 3014 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-04T23:40:38.031Z | false | 3021 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mm7540dahig9814mymjjn/actions | 201 | — | 2026-12-04T23:40:44.107Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/actions | 200 | 1 | 2026-12-04T23:40:44.107Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/actions | 200 | 1 | 2026-12-04T23:40:44.107Z | false | 3019 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/actions | 200 | 1 | 2026-12-04T23:40:44.107Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/devices/cmx9mm7540dahig9814mymjjn/actions/cmx9mmxfu0dapig98vdbtamyb/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/update?version=7.0.0&channel=stable | 200 | — | — | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/devices/cmx9mm7540dahig9814mymjjn/update?version=7.0.0&channel=stable | 200 | — | 2026-12-04T23:40:56.220Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 13 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 3011 | pass | pass · Selected slow state; native response. |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-04T23:12:04.882Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-04T23:12:04.882Z | — | 13 | pass | pass · Unchanged active state. |
| GET /api/v1/s/CJl-arI9Ziwr | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 63 | pass | pass |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 59 | pass | pass · Selected slow state; native response. |
| DELETE /api/v1/me/devices/cmx9mm7540dahig9814mymjjn | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 312 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 301 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 313 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 438 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:20:33.664Z | true | 37 | pass | pass |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:20:33.664Z | true | 3028 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events | 200 | 5 | 2026-12-04T23:20:33.664Z | true | 3042 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | true | 23 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | — | true | 3033 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=et | 200 | 4 | 2026-12-04T23:12:04.142Z | true | 3029 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | true | 23 | pass | pass |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | — | true | 3034 | pass | pass · Selected slow state; native response. |
| GET /api/v1/events/cmx9lm25r005uig988dusxpk1/briefing?language=en | 200 | 4 | 2026-12-04T23:12:04.142Z | true | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:20:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:20:00.000Z | false | 3010 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T23:20:00.000Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:20:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:20:00.000Z | false | 3017 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-04T23:20:00.000Z | false | 3018 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 25 | 2026-12-04T14:30:00.000Z | false | 3009 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 133 | 2026-12-04T14:30:00.000Z | false | 3017 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 264 | 2026-12-04T14:30:00.000Z | false | 3015 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 3024 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 3054 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 63 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 3071 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | 2026-12-04T23:20:22.611Z | false | 3076 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 30 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 3034 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | 2026-12-04T23:20:22.225Z | false | 3039 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | 2026-12-04T23:20:22.993Z | false | 3026 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 28 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 3041 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | 2026-12-04T23:20:22.225Z | false | 3031 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:00:22.135Z | false | 47 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:00:22.135Z | false | 3021 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-04T23:00:22.135Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 3009 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/AAPL/profile | 200 | — | 2026-12-04T23:20:22.225Z | false | 3028 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 3023 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 3023 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 3016 | pass | pass · Selected slow state; native response. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | 2026-12-04T23:13:57.835Z | false | 3030 | pass | pass · Selected slow state; canonical response. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 11 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 3019 | pass | pass · Validated typed selected-state frame. |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:12:04.144Z | false | 12 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/stream?symbols=AAPL,MSFT&scenario=slow&lastEventId=0 | 200 | 1 | 2026-12-04T23:12:04.140Z | false | 3021 | pass | pass · Validated typed selected-state frame. |
| COVERAGE GET /api/v1/narration/audio/{id} | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/map/world.pmtiles | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/map/tiles/{z}/{x}/{y}.mvt | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/media/{key}.webp | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |
| COVERAGE GET /api/v1/s/{code} | 0 | — | — | — | 0 | FAIL | FAIL · No passing actual HTTP probe carried the selected scenario for this operation. |

Passed 808/814. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
