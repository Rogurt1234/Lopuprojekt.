# Real backend endpoint audit (finalisation-part2-second)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 45 | — | — | 222 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 45 | — | — | 174 | pass | pass |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 380 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 295 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | true | 2248 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 7 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 6 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T08:30:56.148Z | false | 24 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T08:31:06.447Z | false | 88 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 28 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 11 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 41 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 60 | pass | pass |
| GET /api/v1/i18n/et | 200 | 830 | 2026-12-05T08:31:06.693Z | false | 66 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 158 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 830 | — | false | 8 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T07:46:00.000Z | true | 38 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T08:26:00.000Z | true | 47 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 26 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 193 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 51 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | true | 59 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T08:07:00.000Z | false | 86 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 224 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T08:31:07.762Z | false | 339 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 14 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 21 | — | false | 9 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 21 | — | false | 181 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 49 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 10 | — | false | 79 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T08:31:08.531Z | false | 100 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 43 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/lines/gtfs%3A0007a91596694e5a652d89b83fddb4c5/shape | 200 | 7 | — | false | 22 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T08:31:08.682Z | false | 12 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T08:31:08.692Z | false | 10 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T08:31:08.703Z | false | 12 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 13 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 20 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T08:26:00.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmxa5joq500hpig74ostesz2e | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T08:31:11.086Z | — | 7 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T08:31:11.086Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T08:31:11.128Z | false | 6 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa5l3br0001igzsau0x5f8o | 200 | — | 2026-12-05T08:31:11.128Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa5l3am003eig701tm9mzjb | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa5l5my003gig70c7ysmcju | 200 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa5l5my003gig70c7ysmcju | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 27 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | true | 214 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T08:31:17.760Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T08:21:00.000Z | false | 21 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T08:31:18.968Z | — | 10 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T08:31:18.968Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa5l9dk003mig70z1ler6mn | 204 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T08:31:15.018Z | — | 10 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T08:31:15.018Z | false | 12 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 8 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T08:26:00.000Z | false | 37 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-05T05:49:35.412Z | false | 49 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 40 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2527 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 17 | 2026-12-04T22:26:01.000Z | false | 143 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 87 | 2026-12-05T00:00:00.000Z | false | 85 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 236 | 2026-12-05T07:58:12.000Z | false | 235 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T07:55:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T07:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 163 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T08:15:00.000Z | true | 133 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T08:15:00.000Z | true | 214 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T07:00:10.000Z | false | 72 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 452 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T08:30:00.000Z | false | 166 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T10:30:00.000Z | false | 180 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 14 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-04 | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:22:51.004Z | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-04T16:43:02.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:30:01.147Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T08:00:00.000Z | true | 30 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 25 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-05T05:28:55.000Z | false | 88 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T08:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796459400/0/0/0.png | 200 | — | — | — | 171 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T08:31:24.729Z | — | 10 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T08:31:24.729Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T08:31:24.729Z | — | 9 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa5ldtl003xig70kldzo401 | 200 | — | 2026-12-05T08:31:24.729Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T08:31:25.966Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmxa5lerx0003igzs75pyky64/read | 200 | — | 2026-12-05T08:31:25.966Z | — | 9 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T08:31:25.966Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 9842 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T08:31:27.754Z | — | 8 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa5lg5m0040ig70tj1ozeaf | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:31:28.963Z | — | 16 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T08:31:30.800Z | false | 27 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T08:31:31.398Z | false | 16 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d1605978-946b-4ed6-8425-b7d3b0354f2e | 200 | 0 | 2026-12-05T08:31:31.395Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/c59f39a0-197e-4d17-85a0-57d191cd3a2a | 200 | — | 2026-12-05T08:31:30.800Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d1605978-946b-4ed6-8425-b7d3b0354f2e/switch | 409 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa5lh360041ig70h57net19/home | 200 | — | 2026-12-05T08:31:31.395Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa5lh360041ig70h57net19/home/actions | 409 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa5lh360041ig70h57net19/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T08:31:36.836Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa5lh360041ig70h57net19/home-commands/claim | 200 | — | — | false | 14 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa5lh360041ig70h57net19/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d1605978-946b-4ed6-8425-b7d3b0354f2e | 204 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T08:31:39.884Z | false | 11 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T08:31:39.884Z | false | 6 | pass | pass |
| GET /api/v1/households/cmxa5lpik0047ig70ycvelaxy | 200 | 0 | 2026-12-05T08:31:39.884Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmxa5lpik0047ig70ycvelaxy | 200 | — | 2026-12-05T08:31:39.884Z | false | 18 | pass | pass |
| GET /api/v1/households/cmxa5lpik0047ig70ycvelaxy/space | 200 | — | 2026-12-05T08:31:39.884Z | false | 8 | pass | pass |
| GET /api/v1/households/cmxa5lpik0047ig70ycvelaxy/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/invites/missing | 204 | — | — | — | 7 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/transfer | 400 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/lists | 201 | — | 2026-12-05T08:31:44.131Z | false | 18 | pass | pass |
| PATCH /api/v1/households/cmxa5lpik0047ig70ycvelaxy/lists/cmxa5lssi004aig70j2y6iugd | 200 | — | 2026-12-05T08:31:44.131Z | false | 18 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/lists/cmxa5lssi004aig70j2y6iugd/items | 201 | — | 2026-12-05T08:31:45.346Z | false | 20 | pass | pass |
| PATCH /api/v1/households/cmxa5lpik0047ig70ycvelaxy/lists/cmxa5lssi004aig70j2y6iugd/items/cmxa5ltqa004eig70lnhuouet | 200 | — | 2026-12-05T08:31:45.346Z | false | 18 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/notes | 201 | — | 2026-12-05T08:31:46.563Z | false | 18 | pass | pass |
| PATCH /api/v1/households/cmxa5lpik0047ig70ycvelaxy/notes/cmxa5luo3004gig70aprp5tef | 200 | — | 2026-12-05T08:31:46.563Z | false | 14 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/reminders | 201 | — | 2026-12-05T08:31:47.777Z | false | 21 | pass | pass |
| PATCH /api/v1/households/cmxa5lpik0047ig70ycvelaxy/reminders/cmxa5lvlt004iig70p6zxb5na | 200 | — | 2026-12-05T08:31:47.777Z | false | 20 | pass | pass |
| POST /api/v1/households/cmxa5lpik0047ig70ycvelaxy/notices/missing/read | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:31:49.607Z | — | 10 | pass | pass |
| PUT /api/v1/households/cmxa5lpik0047ig70ycvelaxy/devices/cmxa5lx0n004jig70vpvgsutj | 200 | — | 2026-12-05T08:31:39.884Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmxa5lx0n004jig70vpvgsutj/household | 200 | — | 2026-12-05T08:31:47.777Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmxa5lx0n004jig70vpvgsutj/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmxa5lx0n004jig70vpvgsutj/household/actions | 200 | — | — | false | 21 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/devices/cmxa5lx0n004jig70vpvgsutj | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T08:31:53.255Z | false | 24 | pass | pass |
| DELETE /api/v1/me/parcels/a24cf443-03ee-44b2-bd74-642039e56644 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T08:31:54.478Z | false | 204 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 154 | pass | pass |
| PATCH /api/v1/me/calendars/connections/63016b18-9b7b-4d52-8f14-fae08ffcfc8b | 200 | — | 2026-12-05T08:31:54.478Z | false | 16 | pass | pass |
| POST /api/v1/me/calendars/connections/63016b18-9b7b-4d52-8f14-fae08ffcfc8b/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/63016b18-9b7b-4d52-8f14-fae08ffcfc8b | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/lists/cmxa5lssi004aig70j2y6iugd/items/cmxa5ltqa004eig70lnhuouet | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/lists/cmxa5lssi004aig70j2y6iugd | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/notes/cmxa5luo3004gig70aprp5tef | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy/reminders/cmxa5lvlt004iig70p6zxb5na | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmxa5lpik0047ig70ycvelaxy | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | true | 29 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | true | 32 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 40 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | true | 129 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | true | 38 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T08:05:01.876Z | false | 1291 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 6 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | true | 25 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 28 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T08:32:06.377Z | false | 9 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/8b12f441-67b8-4039-b1a2-db8cc6f043fb | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T08:32:08.207Z | false | 13 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T08:32:08.207Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa5mbdb005gig70ujbokq4p/label | 200 | — | — | false | 12 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa5kxg80021ig70pvs81wes | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-5240ed92ed2227c2b6a3 | 200 | 1 | 2026-12-05T08:32:03.347Z | false | 8 | pass | pass |
| PATCH /api/v1/admin/users/cmxa5m7ma0004igzs59b210kc | 200 | — | 2026-12-05T08:32:03.347Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmxa5m7ma0004igzs59b210kc | 200 | — | 2026-12-05T08:32:03.347Z | false | 12 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 57 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T08:31:24.277Z | false | 642 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 10 | 2026-12-05T08:30:16.288Z | false | 11 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 10 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T08:32:10.009Z | false | 29 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T08:32:11.368Z | false | 12 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 9 | 2026-12-05T08:32:11.372Z | false | 9 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa5kxg80021ig70pvs81wes | 200 | 24 | 2026-12-05T08:32:11.386Z | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:32:11.968Z | — | 12 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T08:32:13.789Z | false | 14 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa5mfod006kig705oolcm0f | 200 | — | 2026-12-05T08:32:13.789Z | false | 12 | pass | pass |
| GET /api/v1/admin/experiments/cmxa5mfod006kig705oolcm0f/results | 200 | 0 | 2026-12-05T08:32:13.789Z | false | 12 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/experiments/cmxa5mfod006kig705oolcm0f/events | 202 | — | — | false | 8 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa5me9s006fig70qnlepgn2/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/experiments/cmxa5mfod006kig705oolcm0f/events | 202 | — | — | false | 10 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T08:32:15.625Z | false | 16 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa5me9s006fig70qnlepgn2/releases?version=0.0.0-audit.probe5447752523fb55fd | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/releases/cmxa5mhjr006tig70k8nkh1jf/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmxa5joq500hpig74ostesz2e/translation?language=et | 200 | — | — | false | 17 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 13 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/translations | 200 | 1 | — | false | 34 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmxa5jy810011ig70v9u9tdzg/briefing/audio?lang=et | 200 | — | — | false | 156 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 167 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/narration | 200 | — | — | false | 151 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 8 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmxa5jy810011ig70v9u9tdzg/coverage | 200 | 2 | 2026-12-05T08:21:00.000Z | false | 52 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/coverage | 200 | 2 | 2026-12-05T08:21:00.000Z | false | 33 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 7 | pass | pass |
| GET /api/v1/news/stories/cmx9w9gww00ekighorvfkitx6/summary | 200 | 3 | 2026-12-05T07:46:00.000Z | false | 38 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/story-summary | 200 | 3 | 2026-12-05T07:46:00.000Z | false | 37 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T08:30:01.192Z | false | 21 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T08:24:30.319Z | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T08:24:30.339Z | false | 34 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T08:32:20.463Z | false | 16 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa5me9s006fig70qnlepgn2/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/feedback | 201 | — | 2026-12-05T08:32:21.688Z | false | 26 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa5me9s006fig70qnlepgn2/feature-flags | 200 | 49 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/heartbeat | 200 | 0 | — | — | 26 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa5kxg80021ig70pvs81wes&paired=true&online=true | 200 | 1 | 2026-12-05T08:32:22.288Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmxa5me9s006fig70qnlepgn2 | 200 | — | 2026-12-05T08:32:22.288Z | false | 21 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T08:32:22.888Z | false | 21 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa5mmp4007hig709l5in1g6 | 200 | — | 2026-12-05T08:32:22.888Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa5me9s006fig70qnlepgn2 | 200 | 1 | 2026-12-05T08:32:22.888Z | false | 11 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa5mmp4007hig709l5in1g6 | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T08:32:24.706Z | false | 18 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T08:32:24.706Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmxa5me9s006fig70qnlepgn2/broadcasts | 200 | 1 | 2026-12-05T08:32:24.706Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa5mo3l007rig70g0uwnyq6 | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa5m7mc0005igzsw7f850tk | 200 | — | 2026-12-05T08:32:25.913Z | false | 14 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T08:32:25.913Z | false | 6 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa5m7mc0005igzsw7f850tk | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T08:32:21.688Z | false | 9 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa5m7me0007igzsqrlf1ppo | 200 | — | 2026-12-05T08:32:03.350Z | false | 14 | pass | pass |
| GET /api/v1/me/devices/cmxa5me9s006fig70qnlepgn2/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/devices/cmxa5me9s006fig70qnlepgn2/log-consents | 201 | — | 2026-12-05T08:32:27.745Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmxa5me9s006fig70qnlepgn2/log-requests | 202 | — | 2026-12-05T08:32:28.356Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmxa5me9s006fig70qnlepgn2/log-requests | 200 | 1 | 2026-12-05T08:32:28.356Z | false | 9 | pass | pass |
| GET /api/v1/devices/cmxa5me9s006fig70qnlepgn2/log-requests | 200 | 1 | 2026-12-05T08:32:28.356Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmxa5me9s006fig70qnlepgn2/log-requests/cmxa5mqx0008cig7018ahdjgo/result | 200 | — | — | false | 19 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa5me9s006fig70qnlepgn2/log-requests/cmxa5mqx0008cig7018ahdjgo | 200 | 1 | 2026-12-05T08:32:28.356Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmxa5me9s006fig70qnlepgn2/log-consents/cmxa5mqg10088ig70q2ha3lnz | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 17 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T08:32:31.381Z | false | 43 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 5 | 2026-12-05T08:32:31.381Z | false | 142 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 10 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 21 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 40 | — | false | 30 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 750 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T08:21:00.000Z | false | 180 | pass | pass |
| GET /api/v1/events/cmx9w9gww00ekighorvfkitx6/briefing?language=et | 200 | 5 | — | false | 88 | pass | pass |
| GET /api/v1/events/cmx9w9gww00ekighorvfkitx6/briefing?language=en | 200 | 5 | — | false | 104 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 225 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 221 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 23 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1380 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 995 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 437 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 314 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T09:06:03.682547+00:00 | false | 123 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T09:44:44.812Z | false | 119 | pass | pass · Replay strictly after Last-Event-ID 6312 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 37 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 115 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 13 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 47 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 84 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 128 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 19 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 11 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:32:47.683Z | — | 10 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T08:32:49.525Z | false | 28 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T08:32:49.537Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/373c141a-0311-415f-a8df-e3dd8c0f8178 | 200 | — | 2026-12-05T08:32:50.126Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/373c141a-0311-415f-a8df-e3dd8c0f8178/url | 200 | — | 2026-12-05T08:32:50.126Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=373c141a-0311-415f-a8df-e3dd8c0f8178&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=373c141a-0311-415f-a8df-e3dd8c0f8178&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T08:32:50.126Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/373c141a-0311-415f-a8df-e3dd8c0f8178/url | 200 | — | 2026-12-05T08:32:50.126Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=373c141a-0311-415f-a8df-e3dd8c0f8178&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/images | 200 | 1 | 2026-12-05T08:32:51.370Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/images/373c141a-0311-415f-a8df-e3dd8c0f8178/url | 200 | — | 2026-12-05T08:32:50.126Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/373c141a-0311-415f-a8df-e3dd8c0f8178 | 204 | — | — | — | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T08:32:53.164Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/status | 200 | — | 2026-12-05T08:32:47.683Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T08:32:47.683Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmxa5n5tu0096ig706mv9qi2k | 200 | — | 2026-12-05T08:32:47.683Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/display-settings | 200 | 11 | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/feed | 200 | 80 | 2026-12-05T08:32:54.395Z | true | 1087 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/events | 202 | — | — | — | 45 | pass | pass |
| POST /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/heartbeat | 200 | 0 | — | — | 9 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T08:32:56.095Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/actions | 201 | — | 2026-12-05T08:32:56.701Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/actions | 200 | 1 | 2026-12-05T08:32:56.701Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/actions/cmxa5ncsd00a4ig708ojd0g6e/ack | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/devices/cmxa5n5tu0096ig706mv9qi2k/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 8 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 8 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/rZWfhVCHLohc | 302 | — | — | — | 18 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | true | 61 | pass | pass |
| DELETE /api/v1/me/devices/cmxa5n5tu0096ig706mv9qi2k | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 301 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 309 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 307 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |

Passed 438/438. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
