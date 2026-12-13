# Real backend endpoint audit (finalisation-part2-first)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 43 | — | — | 406 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 44 | — | — | 312 | pass | pass |
| GET /health/ready | 200 | — | — | — | 47 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 850 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 288 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 1048 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 7 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 6 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T08:22:46.012Z | false | 21 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T08:23:03.163Z | false | 88 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 22 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 14 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 27 | pass | pass |
| GET /api/v1/i18n/et | 200 | 830 | 2026-12-05T08:23:03.329Z | false | 54 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 136 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 830 | — | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T07:46:00.000Z | false | 25 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T08:20:00.000Z | false | 46 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 21 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 13 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 172 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 49 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | true | 54 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 168 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T08:07:00.000Z | false | 72 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 190 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T08:23:04.424Z | false | 7644 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 13 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 355 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 2713 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 22 | — | false | 133 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 61 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 10 | — | false | 107 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T08:23:15.522Z | false | 102 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 42 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 2 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/lines/gtfs%3A0007a91596694e5a652d89b83fddb4c5/shape | 200 | 7 | — | false | 23 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T08:23:15.686Z | false | 14 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T08:23:15.698Z | false | 12 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T08:23:15.711Z | false | 12 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 13 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 24 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T08:20:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmxa5ad8t002kig74jstvo1y4 | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T08:23:18.104Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T08:23:18.104Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T08:23:18.157Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa5aydo0001igxshdhx7es5 | 200 | — | 2026-12-05T08:23:18.157Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa5ayc7004fig74qlzut9zu | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa5b0p4004iig74cx7gcb9j | 200 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa5b0p4004iig74cx7gcb9j | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 37 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 186 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T08:23:24.805Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T08:07:00.000Z | false | 22 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T08:23:26.011Z | — | 10 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T08:23:26.011Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa5b4fu004nig74fzh2jpjx | 204 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T08:23:25.035Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T08:23:25.035Z | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 10 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T08:20:00.000Z | false | 52 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-05T05:49:35.412Z | false | 60 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 42 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 959 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 17 | 2026-12-04T22:26:01.000Z | false | 61 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 87 | 2026-12-05T00:00:00.000Z | false | 71 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 236 | 2026-12-05T07:58:12.000Z | false | 231 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T07:55:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T07:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 143 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T08:15:00.000Z | true | 290 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T08:15:00.000Z | true | 340 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T07:00:10.000Z | false | 75 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | true | 2421 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 466 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T08:20:00.000Z | false | 172 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T10:15:00.000Z | false | 163 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 202 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 15 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-04 | false | 13 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:22:51.004Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-04T16:43:02.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:22:46.527Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T08:00:00.000Z | true | 28 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-05T05:28:55.000Z | false | 70 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T08:20:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796458800/0/0/0.png | 200 | — | — | — | 166 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T08:23:32.969Z | — | 10 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T08:23:32.969Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T08:23:32.969Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa5b9t50050ig74zu1z39rp | 200 | — | 2026-12-05T08:23:32.969Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T08:23:34.213Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmxa5baro0003igxspdcmjuii/read | 200 | — | 2026-12-05T08:23:34.213Z | — | 9 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T08:23:34.213Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 9800 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T08:23:35.993Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa5bc550053ig745uw5igru | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:23:37.209Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T08:23:39.039Z | false | 27 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T08:23:39.633Z | false | 15 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/44bd0ab5-3a4d-48df-9f28-1bf298604630 | 200 | 0 | 2026-12-05T08:23:39.629Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/55aebfa0-29be-4b57-9c2d-75b2e522407f | 200 | — | 2026-12-05T08:23:39.039Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/44bd0ab5-3a4d-48df-9f28-1bf298604630/switch | 409 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa5bd2x0054ig74hev9dhn4/home | 200 | — | 2026-12-05T08:23:39.629Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmxa5bd2x0054ig74hev9dhn4/home/actions | 409 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa5bd2x0054ig74hev9dhn4/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T08:23:45.073Z | false | 7 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa5bd2x0054ig74hev9dhn4/home-commands/claim | 200 | — | — | false | 15 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa5bd2x0054ig74hev9dhn4/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/44bd0ab5-3a4d-48df-9f28-1bf298604630 | 204 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T08:23:48.090Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T08:23:48.090Z | false | 6 | pass | pass |
| GET /api/v1/households/cmxa5blh60059ig74544184n8 | 200 | 0 | 2026-12-05T08:23:48.090Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmxa5blh60059ig74544184n8 | 200 | — | 2026-12-05T08:23:48.090Z | false | 16 | pass | pass |
| GET /api/v1/households/cmxa5blh60059ig74544184n8/space | 200 | — | 2026-12-05T08:23:48.090Z | false | 8 | pass | pass |
| GET /api/v1/households/cmxa5blh60059ig74544184n8/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/invites/missing | 204 | — | — | — | 7 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/members/missing | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/lists | 201 | — | 2026-12-05T08:23:52.314Z | false | 18 | pass | pass |
| PATCH /api/v1/households/cmxa5blh60059ig74544184n8/lists/cmxa5boqh005cig743g2yf12f | 200 | — | 2026-12-05T08:23:52.314Z | false | 17 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/lists/cmxa5boqh005cig743g2yf12f/items | 201 | — | 2026-12-05T08:23:53.524Z | false | 17 | pass | pass |
| PATCH /api/v1/households/cmxa5blh60059ig74544184n8/lists/cmxa5boqh005cig743g2yf12f/items/cmxa5bpo4005eig74j184bl12 | 200 | — | 2026-12-05T08:23:53.524Z | false | 19 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/notes | 201 | — | 2026-12-05T08:23:54.740Z | false | 15 | pass | pass |
| PATCH /api/v1/households/cmxa5blh60059ig74544184n8/notes/cmxa5bqlw005gig74qz5d0d84 | 200 | — | 2026-12-05T08:23:54.740Z | false | 21 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/reminders | 201 | — | 2026-12-05T08:23:55.941Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmxa5blh60059ig74544184n8/reminders/cmxa5brj8005jig74hwviejd8 | 200 | — | 2026-12-05T08:23:55.941Z | false | 18 | pass | pass |
| POST /api/v1/households/cmxa5blh60059ig74544184n8/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:23:57.770Z | — | 14 | pass | pass |
| PUT /api/v1/households/cmxa5blh60059ig74544184n8/devices/cmxa5bsy2005kig74fk6f34eq | 200 | — | 2026-12-05T08:23:48.090Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmxa5bsy2005kig74fk6f34eq/household | 200 | — | 2026-12-05T08:23:55.941Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmxa5bsy2005kig74fk6f34eq/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa5bsy2005kig74fk6f34eq/household/actions | 200 | — | — | false | 378 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/devices/cmxa5bsy2005kig74fk6f34eq | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T08:24:01.398Z | false | 21 | pass | pass |
| DELETE /api/v1/me/parcels/b9e9f280-6a7b-4721-be7f-f12d7d9cb551 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T08:24:02.650Z | false | 194 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 140 | pass | pass |
| PATCH /api/v1/me/calendars/connections/77efe2c7-3a82-4aa2-85a0-90d4b7fa3409 | 200 | — | 2026-12-05T08:24:02.650Z | false | 22 | pass | pass |
| POST /api/v1/me/calendars/connections/77efe2c7-3a82-4aa2-85a0-90d4b7fa3409/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/77efe2c7-3a82-4aa2-85a0-90d4b7fa3409 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/lists/cmxa5boqh005cig743g2yf12f/items/cmxa5bpo4005eig74j184bl12 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/lists/cmxa5boqh005cig743g2yf12f | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/notes/cmxa5bqlw005gig74qz5d0d84 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8/reminders/cmxa5brj8005jig74hwviejd8 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmxa5blh60059ig74544184n8 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 34 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 32 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 29 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 27 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | true | 38 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T08:05:01.876Z | false | 3159 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 12 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | true | 16 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 29 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T08:24:16.295Z | false | 10 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/75c85f53-caf2-4b53-8f3f-b4984a77c570 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T08:24:18.122Z | false | 14 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T08:24:18.122Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa5c8ne006iig74hds1oree/label | 200 | — | — | false | 15 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa5ald40044ig74l5g5lm5c | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b7ee4ebe858d65ef65b5 | 200 | 1 | 2026-12-05T08:24:13.274Z | false | 10 | pass | pass |
| PATCH /api/v1/admin/users/cmxa5c4wp0004igxsmgfmfwws | 200 | — | 2026-12-05T08:24:13.274Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmxa5c4wp0004igxsmgfmfwws | 200 | — | 2026-12-05T08:24:13.274Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 54 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T08:23:32.562Z | false | 620 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 9 | 2026-12-05T08:22:46.080Z | false | 9 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 7 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T08:24:20.049Z | false | 22 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T08:24:21.253Z | false | 17 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 7 | 2026-12-05T08:24:21.258Z | false | 8 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa5ald40044ig74l5g5lm5c | 200 | 24 | 2026-12-05T08:24:21.274Z | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:24:21.853Z | — | 13 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T08:24:23.676Z | false | 28 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa5ccxo007mig74b157k1ib | 200 | — | 2026-12-05T08:24:23.676Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmxa5ccxo007mig74b157k1ib/results | 200 | 0 | 2026-12-05T08:24:23.676Z | false | 17 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmxa5ccxo007mig74b157k1ib/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/experiments | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/experiments/cmxa5ccxo007mig74b157k1ib/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T08:24:25.503Z | false | 20 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/releases?version=0.0.0-audit.probe68a2620224d3f9eb | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/releases/cmxa5cesk007uig74ictr7r85/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmxa4txil01kaigygyf7o27nb/translation?language=et | 200 | — | — | false | 13 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/translations | 200 | 1 | — | false | 19 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8obkbn004lighg46sb4nqo/briefing/audio?lang=et | 200 | — | — | false | 93 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 76 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/narration | 200 | — | — | false | 90 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmxa56w3m01vtigyg7ydp12el/coverage | 200 | 2 | 2026-12-05T08:06:19.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/coverage | 200 | 2 | 2026-12-05T08:06:19.000Z | false | 28 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9w9gww00ekighorvfkitx6/summary | 200 | 3 | 2026-12-05T07:46:00.000Z | false | 25 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/story-summary | 200 | 3 | 2026-12-05T07:46:00.000Z | false | 27 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T08:22:46.461Z | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T06:08:27.840Z | false | 16 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T06:08:27.867Z | false | 22 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T08:24:30.306Z | false | 12 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/analytics-settings | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/analytics/events | 202 | — | — | false | 10 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/feedback | 201 | — | 2026-12-05T08:24:31.526Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa5ald40044ig74l5g5lm5c&paired=true&online=true | 200 | 1 | 2026-12-05T08:24:32.125Z | false | 10 | pass | pass |
| GET /api/v1/admin/devices/cmxa5cbj1007hig74xf4wq2t4 | 200 | — | 2026-12-05T08:24:32.125Z | false | 10 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T08:24:32.734Z | false | 12 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa5cjx9008kig74jiahytpb | 200 | — | 2026-12-05T08:24:32.734Z | false | 11 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa5cbj1007hig74xf4wq2t4 | 200 | 1 | 2026-12-05T08:24:32.734Z | false | 7 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa5cjx9008kig74jiahytpb | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T08:24:34.560Z | false | 17 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T08:24:34.560Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/broadcasts | 200 | 1 | 2026-12-05T08:24:34.560Z | false | 7 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa5clc0008uig74myt70yo3 | 204 | — | — | — | 10 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa5c4wr0005igxsv2g51gt0 | 200 | — | 2026-12-05T08:24:35.774Z | false | 18 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T08:24:35.774Z | false | 7 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa5c4wr0005igxsv2g51gt0 | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T08:24:31.526Z | false | 9 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa5c4wt0007igxs3k4iwtk5 | 200 | — | 2026-12-05T08:24:13.277Z | false | 14 | pass | pass |
| GET /api/v1/me/devices/cmxa5cbj1007hig74xf4wq2t4/log-consents | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/devices/cmxa5cbj1007hig74xf4wq2t4/log-consents | 201 | — | 2026-12-05T08:24:37.587Z | false | 11 | pass | pass |
| POST /api/v1/admin/devices/cmxa5cbj1007hig74xf4wq2t4/log-requests | 202 | — | 2026-12-05T08:24:38.195Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmxa5cbj1007hig74xf4wq2t4/log-requests | 200 | 1 | 2026-12-05T08:24:38.195Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/log-requests | 200 | 1 | 2026-12-05T08:24:38.195Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa5cbj1007hig74xf4wq2t4/log-requests/cmxa5co4z009fig74yob2khy9/result | 200 | — | — | false | 12 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa5cbj1007hig74xf4wq2t4/log-requests/cmxa5co4z009fig74yob2khy9 | 200 | 1 | 2026-12-05T08:24:38.195Z | false | 9 | pass | pass |
| DELETE /api/v1/me/devices/cmxa5cbj1007hig74xf4wq2t4/log-consents/cmxa5cno3009big74ac25r74w | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T08:24:41.216Z | false | 33 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 5 | 2026-12-05T08:24:41.216Z | false | 112 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 15 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 40 | — | false | 28 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 585 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T08:07:00.000Z | false | 121 | pass | pass |
| GET /api/v1/events/cmx9w9gww00ekighorvfkitx6/briefing?language=et | 200 | 5 | — | false | 58 | pass | pass |
| GET /api/v1/events/cmx9w9gww00ekighorvfkitx6/briefing?language=en | 200 | 5 | — | false | 51 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 185 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 189 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 23 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1137 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 796 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 355 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 21 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 192 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T08:30:27.574Z | false | 68 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T08:30:27.577Z | false | 67 | pass | pass · Replay strictly after Last-Event-ID 6268 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 29 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 88 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 6 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 31 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 27 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 28 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 26 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | false | 68 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 20 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 111 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 10 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 11 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:24:56.303Z | — | 10 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T08:24:58.140Z | false | 33 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T08:24:58.157Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/7198ba38-996e-46dd-896b-e8db26646a73 | 200 | — | 2026-12-05T08:24:58.736Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/7198ba38-996e-46dd-896b-e8db26646a73/url | 200 | — | 2026-12-05T08:24:58.736Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=7198ba38-996e-46dd-896b-e8db26646a73&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=7198ba38-996e-46dd-896b-e8db26646a73&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T08:24:58.736Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/7198ba38-996e-46dd-896b-e8db26646a73/url | 200 | — | 2026-12-05T08:24:58.736Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=7198ba38-996e-46dd-896b-e8db26646a73&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/images | 200 | 1 | 2026-12-05T08:24:59.978Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/images/7198ba38-996e-46dd-896b-e8db26646a73/url | 200 | — | 2026-12-05T08:24:58.736Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/7198ba38-996e-46dd-896b-e8db26646a73 | 204 | — | — | — | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T08:25:01.823Z | false | 66 | pass | pass |
| GET /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/status | 200 | — | 2026-12-05T08:24:56.303Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T08:24:56.303Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmxa5d23y00a7ig74rveojsnq | 200 | — | 2026-12-05T08:24:56.303Z | — | 8 | pass | pass |
| GET /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/display-settings | 200 | 11 | — | — | 35 | pass | pass |
| GET /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/feed | 200 | 80 | 2026-12-05T08:25:03.027Z | true | 1017 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/events | 202 | — | — | — | 53 | pass | pass |
| POST /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/heartbeat | 200 | 0 | — | — | 406 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T08:25:05.039Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/actions | 201 | — | 2026-12-05T08:25:05.248Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/actions | 200 | 1 | 2026-12-05T08:25:05.248Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/actions/cmxa5d90g00bkig74oxqgokzc/ack | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/devices/cmxa5d23y00a7ig74rveojsnq/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 8 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 738 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/wXm80gzMkehw | 302 | — | — | — | 196 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | true | 42 | pass | pass |
| DELETE /api/v1/me/devices/cmxa5d23y00a7ig74rveojsnq | 204 | — | — | — | 337 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 336 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 324 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 316 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |

Passed 437/438. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
