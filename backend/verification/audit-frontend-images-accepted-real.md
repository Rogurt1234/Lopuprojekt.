# Real backend endpoint audit (frontend-images-accepted-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 280 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 190 | pass | pass |
| GET /health/ready | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 822 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 2 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 2 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 69 | 2026-12-05T02:44:05.126Z | false | 16 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T02:41:20.078Z | false | 27 | pass | pass |
| GET /api/v1/i18n/et | 200 | 819 | 2026-12-05T02:41:20.281Z | false | 8 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 2 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 819 | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T02:17:36.000Z | false | 13 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T02:33:24.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 10 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 2 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T02:17:36.000Z | false | 80 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 234 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T02:44:06.951Z | false | 326 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T02:00:00.000+02:00 | false | 9 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 210 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 99 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 105 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 319 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T02:44:08.503Z | false | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 12 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 29 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T02:33:24.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9t15y2002nigf4xxcr8aro | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T02:44:10.625Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T02:44:10.625Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T02:44:10.675Z | false | 5 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9t6u5v0001igd4zcoxw9pf | 200 | — | 2026-12-05T02:44:10.675Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9t6u4g005zig04jn9ivpab | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 19 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9t6wg90061ig04qbf40k1p | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9t6wg90061ig04qbf40k1p | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 484 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T02:44:16.673Z | — | 18 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T02:32:10.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T02:44:17.884Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T02:44:17.884Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9t6zq40065ig04gz9zkdj0 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T02:44:15.034Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T02:44:15.034Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 32 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T02:33:24.000Z | false | 85 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 17 | 2026-12-04T18:54:13.277Z | false | 46 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 42 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 812 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 19 | 2026-12-04T17:14:47.000Z | false | 50 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 44 | 2026-12-05T00:00:00.000Z | false | 45 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 311 | 2026-12-05T01:24:01.000Z | false | 262 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T01:55:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T01:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 229 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T02:30:00.000Z | true | 186 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T02:30:00.000Z | true | 255 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-05T00:43:18.000Z | false | 138 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 487 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T02:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T02:40:00.000Z | false | 199 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T04:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 6 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T01:22:15.854Z | false | 5 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T02:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 21 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T22:36:44.000Z | false | 78 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T02:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796438400/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T02:44:21.756Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T02:44:21.756Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T02:44:21.756Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9t72pn006fig04cy2acjd5 | 200 | — | 2026-12-05T02:44:21.756Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T02:44:23.019Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9t73oq0003igd4tvt11338/read | 200 | — | 2026-12-05T02:44:23.019Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T02:44:23.019Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 9549 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T02:44:24.783Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9t751r006hig04h5dzmi5m | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:44:25.986Z | — | 25 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T02:44:27.823Z | false | 40 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T02:44:28.435Z | false | 36 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/45c8b1b6-4605-4cf7-8a67-5c697ce34d9f | 200 | 0 | 2026-12-05T02:44:28.427Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/30a4c5be-909c-405d-bffe-6ed65792009c | 200 | — | 2026-12-05T02:44:27.823Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/45c8b1b6-4605-4cf7-8a67-5c697ce34d9f/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9t75z6006iig04ponctx9z/home | 200 | — | 2026-12-05T02:44:28.427Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9t75z6006iig04ponctx9z/home/actions | 409 | — | — | — | 28 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9t75z6006iig04ponctx9z/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T02:44:33.847Z | false | 16 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9t75z6006iig04ponctx9z/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9t75z6006iig04ponctx9z/home-commands/audit-missing/result | 404 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/45c8b1b6-4605-4cf7-8a67-5c697ce34d9f | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T02:44:36.884Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T02:44:36.884Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9t7edw006kig04ljayfvje | 200 | 0 | 2026-12-05T02:44:36.884Z | false | 5 | pass | pass |
| PATCH /api/v1/households/cmx9t7edw006kig04ljayfvje | 200 | — | 2026-12-05T02:44:36.884Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx9t7edw006kig04ljayfvje/space | 200 | — | 2026-12-05T02:44:36.884Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9t7edw006kig04ljayfvje/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 31 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/members/missing | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/lists | 201 | — | 2026-12-05T02:44:41.123Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmx9t7edw006kig04ljayfvje/lists/cmx9t7hnm006mig04pty5irsy | 200 | — | 2026-12-05T02:44:41.123Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/lists/cmx9t7hnm006mig04pty5irsy/items | 201 | — | 2026-12-05T02:44:42.349Z | false | 38 | pass | pass |
| PATCH /api/v1/households/cmx9t7edw006kig04ljayfvje/lists/cmx9t7hnm006mig04pty5irsy/items/cmx9t7ilp006oig0435he566s | 200 | — | 2026-12-05T02:44:42.349Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/notes | 201 | — | 2026-12-05T02:44:43.579Z | false | 42 | pass | pass |
| PATCH /api/v1/households/cmx9t7edw006kig04ljayfvje/notes/cmx9t7jjv006qig04q4f95hhb | 200 | — | 2026-12-05T02:44:43.579Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/reminders | 201 | — | 2026-12-05T02:44:44.783Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx9t7edw006kig04ljayfvje/reminders/cmx9t7khb006sig04mgutsy35 | 200 | — | 2026-12-05T02:44:44.783Z | false | 37 | pass | pass |
| POST /api/v1/households/cmx9t7edw006kig04ljayfvje/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:44:46.600Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx9t7edw006kig04ljayfvje/devices/cmx9t7lvs006tig04b4gzvf1y | 200 | — | 2026-12-05T02:44:36.884Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx9t7lvs006tig04b4gzvf1y/household | 200 | — | 2026-12-05T02:44:44.783Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9t7lvs006tig04b4gzvf1y/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9t7lvs006tig04b4gzvf1y/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/devices/cmx9t7lvs006tig04b4gzvf1y | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T02:44:50.243Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/ca731d38-a9cf-474a-b8f4-4cf2ec1fbde6 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T02:44:51.479Z | false | 221 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 164 | pass | pass |
| PATCH /api/v1/me/calendars/connections/83a0ac55-9ba2-448b-8e28-3a0f6fdeb031 | 200 | — | 2026-12-05T02:44:51.479Z | false | 39 | pass | pass |
| POST /api/v1/me/calendars/connections/83a0ac55-9ba2-448b-8e28-3a0f6fdeb031/events | 503 | — | — | — | 33 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/83a0ac55-9ba2-448b-8e28-3a0f6fdeb031 | 204 | — | — | — | 39 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/lists/cmx9t7hnm006mig04pty5irsy/items/cmx9t7ilp006oig0435he566s | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/lists/cmx9t7hnm006mig04pty5irsy | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/notes/cmx9t7jjv006qig04q4f95hhb | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje/reminders/cmx9t7khb006sig04mgutsy35 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9t7edw006kig04ljayfvje | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 44 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 49 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 90 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T02:05:01.018Z | false | 1130 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 321 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 179 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 23 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 109 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 19 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 68 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 167 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T02:45:03.611Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/a33c249a-94ff-4168-bfa7-17ef3123f29f | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T02:45:05.347Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T02:45:05.347Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9t80ci0079ig04hrrmgxh1/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9t6s03005xig04g1bwm1se | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-c58bf55310f829022f9c | 200 | 1 | 2026-12-05T02:45:00.502Z | false | 13 | pass | pass |
| PATCH /api/v1/admin/users/cmx9t7wly0004igd4yvuymkun | 200 | — | 2026-12-05T02:45:00.502Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx9t7wly0004igd4yvuymkun | 200 | — | 2026-12-05T02:45:00.502Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 95 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T02:45:04.230Z | false | 545 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 12 | 2026-12-05T02:45:00.437Z | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T02:45:05.041Z | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T02:45:08.455Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-05T02:45:08.469Z | false | 36 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9t6s03005xig04g1bwm1se | 200 | 23 | 2026-12-05T02:45:08.512Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:45:09.052Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T02:45:10.903Z | false | 30 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9t84mv008cig04n14tz8xg | 200 | — | 2026-12-05T02:45:10.903Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx9t84mv008cig04n14tz8xg/results | 200 | 0 | 2026-12-05T02:45:10.903Z | false | 22 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx9t84mv008cig04n14tz8xg/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9t837g0087ig04cc7grcvj/experiments | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/experiments/cmx9t84mv008cig04n14tz8xg/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T02:45:12.727Z | false | 30 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9t837g0087ig04cc7grcvj/releases?version=0.0.0-audit.probe360a76f7d3989b5f | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/releases/cmx9t86i0008jig04eqjsnhx8/seen | 404 | — | — | — | 17 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9pghnf002pigssuaj0jrpx/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/translations | 200 | 1 | — | false | 28 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9ouabm005nigw0jfe3obgb/briefing/audio?lang=et | 200 | — | — | false | 144 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 69 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/narration | 200 | — | — | false | 83 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 3 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/coverage | 200 | 3 | 2026-12-05T02:04:44.000Z | false | 23 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/coverage | 200 | 3 | 2026-12-05T02:04:44.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 24 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/story-summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 30 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T02:40:01.767Z | false | 16 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T02:42:37.001Z | false | 25 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T02:42:37.037Z | false | 26 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T02:45:17.563Z | false | 22 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9t837g0087ig04cc7grcvj/analytics-settings | 200 | — | — | false | 30 | pass | pass |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/feedback | 201 | — | 2026-12-05T02:45:18.773Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9t837g0087ig04cc7grcvj/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9t6s03005xig04g1bwm1se&paired=true&online=true | 200 | 1 | 2026-12-05T02:45:19.370Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9t837g0087ig04cc7grcvj | 200 | — | 2026-12-05T02:45:19.370Z | false | 13 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T02:45:19.988Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9t8bn70096ig04ubb64ue2 | 200 | — | 2026-12-05T02:45:19.988Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9t837g0087ig04cc7grcvj | 200 | 1 | 2026-12-05T02:45:19.988Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9t8bn70096ig04ubb64ue2 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T02:45:21.807Z | false | 23 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T02:45:21.807Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9t837g0087ig04cc7grcvj/broadcasts | 200 | 1 | 2026-12-05T02:45:21.807Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9t8d1r009gig04t94hzezs | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9t7wm40005igd4ndjcqut6 | 200 | — | 2026-12-05T02:45:23.009Z | false | 26 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T02:45:23.009Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9t7wm40005igd4ndjcqut6 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T02:45:18.773Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9t7wma0007igd4suhagqws | 200 | — | 2026-12-05T02:45:00.514Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9t837g0087ig04cc7grcvj/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9t837g0087ig04cc7grcvj/log-consents | 201 | — | 2026-12-05T02:45:24.824Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmx9t837g0087ig04cc7grcvj/log-requests | 202 | — | 2026-12-05T02:45:25.443Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9t837g0087ig04cc7grcvj/log-requests | 200 | 1 | 2026-12-05T02:45:25.443Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9t837g0087ig04cc7grcvj/log-requests | 200 | 1 | 2026-12-05T02:45:25.443Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx9t837g0087ig04cc7grcvj/log-requests/cmx9t8fur00a0ig048oda7bna/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9t837g0087ig04cc7grcvj/log-requests/cmx9t8fur00a0ig048oda7bna | 200 | 1 | 2026-12-05T02:45:25.443Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx9t837g0087ig04cc7grcvj/log-consents/cmx9t8fdj009wig04jeo4ew3v | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 50 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 37 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | false | 101 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 32 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 45 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 347 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 6 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 11 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:45:36.333Z | — | 22 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T02:45:38.180Z | false | 27 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T02:45:38.194Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/91dca9cd-59dd-4807-945a-d26ba337389f | 200 | — | 2026-12-05T02:45:38.771Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/91dca9cd-59dd-4807-945a-d26ba337389f/url | 200 | — | 2026-12-05T02:45:38.771Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=91dca9cd-59dd-4807-945a-d26ba337389f&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=91dca9cd-59dd-4807-945a-d26ba337389f&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T02:45:38.771Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/91dca9cd-59dd-4807-945a-d26ba337389f/url | 200 | — | 2026-12-05T02:45:38.771Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=91dca9cd-59dd-4807-945a-d26ba337389f&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/images | 200 | 1 | 2026-12-05T02:45:40.018Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/images/91dca9cd-59dd-4807-945a-d26ba337389f/url | 200 | — | 2026-12-05T02:45:38.771Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/91dca9cd-59dd-4807-945a-d26ba337389f | 204 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/status | 200 | — | 2026-12-05T02:45:36.333Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T02:45:36.333Z | false | 7 | pass | pass |
| PATCH /api/v1/me/devices/cmx9t8o9900a9ig04ud3wn9bo | 200 | — | 2026-12-05T02:45:36.333Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/feed | 200 | 80 | 2026-12-05T02:45:42.432Z | false | 1065 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/events | 202 | — | — | — | 58 | pass | pass |
| POST /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T02:45:44.100Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/actions | 201 | — | 2026-12-05T02:45:44.710Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/actions | 200 | 1 | 2026-12-05T02:45:44.710Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/actions/cmx9t8upy00arig04fj4lodx6/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9t8o9900a9ig04ud3wn9bo/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 16 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/CXpXmeA2O0ZI | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 57 | pass | pass |
| DELETE /api/v1/me/devices/cmx9t8o9900a9ig04ud3wn9bo | 204 | — | — | — | 34 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 289 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 290 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 291 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 403 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T02:17:36.000Z | false | 108 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 40 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 40 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 179 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 197 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1432 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 915 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 451 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 253 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T02:47:20.366Z | false | 71 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T02:55:17.104Z | false | 62 | pass | pass · Replay strictly after Last-Event-ID 5909 |

Passed 403/403. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
