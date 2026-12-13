# Isolated mock backend endpoint audit (mock-scenarios-1796469014008-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 81 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 23 | pass | pass |
| GET /health/ready | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 399 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 71 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 9 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:10:54.289Z | false | 15 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:11:05.851Z | false | 28 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:11:05.902Z | false | 98 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 303 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 12 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 10 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:11:06.324Z | false | 35 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 11 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 11 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 9 | 2026-12-05T11:10:22.259Z | false | 21 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:10:22.259Z | false | 18 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 21 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 39 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 48 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 80 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 58 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 7 | 2026-12-05T11:10:22.259Z | false | 35 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 12 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 3 | 2026-12-05T11:11:06.827Z | false | 69 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 14 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 34 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 258 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 2 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:11:07.332Z | false | 21 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:11:07.360Z | false | 21 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:11:07.389Z | false | 29 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 19 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 44 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:10:22.259Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:11:09.751Z | — | 19 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:11:09.751Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:11:09.880Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmxabatrs0001igysw3xdozgx | 200 | — | 2026-12-05T11:11:09.880Z | — | 32 | pass | pass |
| DELETE /api/v1/me/alerts/cmxabato702fwig60du9r4qon | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 5 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmxabaw0502fyig60fh8bkdvi | 200 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxabaw0502fyig60fh8bkdvi | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 46 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 42 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 128 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:11:16.406Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:07:22.259Z | false | 15 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:11:17.612Z | — | 21 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:11:17.612Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxabazqj02g2ig60gpbqgmvi | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 22 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 39 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 32 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 25 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:10:51.345Z | true | 73 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 17 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 13 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 14 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 13 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 28 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 14 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 12 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:10:47.597Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:10:22.259Z | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:10:22.000Z | false | 15 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:10:22.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:10:22.259Z | false | 66 | pass | pass |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T11:10:51.345Z | false | 60 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:10:22.259Z | false | 29 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | false | 13 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:10:47.998Z | false | 19 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 9 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T16:00:00.000Z | false | 24 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 11 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 31 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 19 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796469000/0/0/0.png | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:11:19.141Z | — | 27 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:11:19.141Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:11:19.141Z | — | 23 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxabb0x002gcig60215msi3h | 200 | — | 2026-12-05T11:11:19.141Z | — | 17 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:11:20.400Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmxabb1w00003igysa7kui628/read | 200 | — | 2026-12-05T11:11:20.400Z | — | 46 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:11:20.400Z | false | 30 | pass | pass · Replay strictly after Last-Event-ID 9 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:11:22.184Z | — | 29 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxabb39k02geig608u6hm7ma | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 29 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 28 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:11:23.386Z | — | 53 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:11:25.246Z | false | 101 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:11:25.837Z | false | 89 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/b2b717c0-d0f9-4429-b62d-7798c37cb29e | 200 | 0 | 2026-12-05T11:11:25.818Z | false | 9 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/cf8ec4bb-4783-440e-ac7b-73c3a3e4d9ba | 200 | — | 2026-12-05T11:11:25.246Z | false | 7 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 51 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/b2b717c0-d0f9-4429-b62d-7798c37cb29e/switch | 409 | — | — | — | 50 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 47 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 41 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxabb46y02gfig60wxox8b62/home | 200 | — | 2026-12-05T11:11:25.818Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmxabb46y02gfig60wxox8b62/home/actions | 409 | — | — | — | 55 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxabb46y02gfig60wxox8b62/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:11:31.244Z | false | 20 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxabb46y02gfig60wxox8b62/home-commands/claim | 200 | — | — | false | 30 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxabb46y02gfig60wxox8b62/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/b2b717c0-d0f9-4429-b62d-7798c37cb29e | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:11:34.294Z | false | 28 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:11:34.294Z | false | 10 | pass | pass |
| GET /api/v1/households/cmxabbcly02ghig608w0rw47p | 200 | 0 | 2026-12-05T11:11:34.294Z | false | 11 | pass | pass |
| PATCH /api/v1/households/cmxabbcly02ghig608w0rw47p | 200 | — | 2026-12-05T11:11:34.294Z | false | 47 | pass | pass |
| GET /api/v1/households/cmxabbcly02ghig608w0rw47p/space | 200 | — | 2026-12-05T11:11:34.294Z | false | 19 | pass | pass |
| GET /api/v1/households/cmxabbcly02ghig608w0rw47p/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/invites | 202 | — | 2026-12-05T11:11:35.496Z | false | 22 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/invites/missing | 204 | — | — | — | 15 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/members/missing | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/lists | 201 | — | 2026-12-05T11:11:38.523Z | false | 49 | pass | pass |
| PATCH /api/v1/households/cmxabbcly02ghig608w0rw47p/lists/cmxabbfvf02gjig60gkzno08d | 200 | — | 2026-12-05T11:11:38.523Z | false | 47 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/lists/cmxabbfvf02gjig60gkzno08d/items | 201 | — | 2026-12-05T11:11:39.736Z | false | 51 | pass | pass |
| PATCH /api/v1/households/cmxabbcly02ghig608w0rw47p/lists/cmxabbfvf02gjig60gkzno08d/items/cmxabbgt402glig60uufbju8j | 200 | — | 2026-12-05T11:11:39.736Z | false | 56 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/notes | 201 | — | 2026-12-05T11:11:40.946Z | false | 103 | pass | pass |
| PATCH /api/v1/households/cmxabbcly02ghig608w0rw47p/notes/cmxabbhqq02gnig60s5ppdnam | 200 | — | 2026-12-05T11:11:40.946Z | false | 122 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/reminders | 201 | — | 2026-12-05T11:11:42.155Z | false | 124 | pass | pass |
| PATCH /api/v1/households/cmxabbcly02ghig608w0rw47p/reminders/cmxabbioa02gpig60qj166fmi | 200 | — | 2026-12-05T11:11:42.155Z | false | 88 | pass | pass |
| POST /api/v1/households/cmxabbcly02ghig608w0rw47p/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:11:43.965Z | — | 44 | pass | pass |
| PUT /api/v1/households/cmxabbcly02ghig608w0rw47p/devices/cmxabbk2l02gqig604fxqm75u | 200 | — | 2026-12-05T11:11:34.294Z | false | 76 | pass | pass |
| GET /api/v1/devices/cmxabbk2l02gqig604fxqm75u/household | 200 | — | 2026-12-05T11:11:42.155Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmxabbk2l02gqig604fxqm75u/agenda | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmxabbk2l02gqig604fxqm75u/household/actions | 200 | — | — | false | 73 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/devices/cmxabbk2l02gqig604fxqm75u | 204 | — | — | — | 67 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:11:47.604Z | false | 65 | pass | pass |
| DELETE /api/v1/me/parcels/458d1c15-a1d5-43cd-aad9-bb3157bbdb1b | 204 | — | — | — | 54 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:11:48.816Z | false | 161 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 83 | pass | pass |
| PATCH /api/v1/me/calendars/connections/d81676b6-0c7f-40d4-a934-b52923eda5c6 | 200 | — | 2026-12-05T11:11:48.816Z | false | 70 | pass | pass |
| POST /api/v1/me/calendars/connections/d81676b6-0c7f-40d4-a934-b52923eda5c6/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 17 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d81676b6-0c7f-40d4-a934-b52923eda5c6 | 204 | — | — | — | 36 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/lists/cmxabbfvf02gjig60gkzno08d/items/cmxabbgt402glig60uufbju8j | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/lists/cmxabbfvf02gjig60gkzno08d | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/notes/cmxabbhqq02gnig60s5ppdnam | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p/reminders/cmxabbioa02gpig60qj166fmi | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmxabbcly02ghig608w0rw47p | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 70 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 61 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 79 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 15 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 19 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 32 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 49 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 52 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 9 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 26 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:11:59.732Z | false | 39 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/313d1f97-b7c7-4fc0-bdbf-d0573499c1d4 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:12:01.544Z | false | 23 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:12:01.544Z | false | 8 | pass | pass |
| PUT /api/v1/admin/feedback/cmxabbxmw02h6ig605w6r1emu/label | 200 | — | — | false | 28 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:10:51.143Z | false | 53 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabaoso02fpig60wbdp4cvr | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-1182f9f40b333da0d33f | 200 | 1 | 2026-12-05T11:11:56.720Z | false | 41 | pass | pass |
| PATCH /api/v1/admin/users/cmxabbtww0004igysd8fma7rm | 200 | — | 2026-12-05T11:11:56.720Z | false | 31 | pass | pass |
| PATCH /api/v1/admin/users/cmxabbtww0004igysd8fma7rm | 200 | — | 2026-12-05T11:11:56.720Z | false | 26 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 44 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:10:48.831Z | false | 56 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:10:48.820Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:12:04.561Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:12:04.572Z | false | 39 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxabaoso02fpig60wbdp4cvr | 200 | 24 | 2026-12-05T11:12:04.635Z | false | 40 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:12:05.157Z | — | 22 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:10:51.229Z | false | 16 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:12:06.983Z | false | 27 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxabc1tz02i9ig60hpl4f3mi | 200 | — | 2026-12-05T11:12:06.983Z | false | 27 | pass | pass |
| GET /api/v1/admin/experiments/cmxabc1tz02i9ig60hpl4f3mi/results | 200 | 0 | 2026-12-05T11:12:06.983Z | false | 50 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/me/experiments/cmxabc1tz02i9ig60hpl4f3mi/events | 202 | — | — | false | 16 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/experiments/cmxabc1tz02i9ig60hpl4f3mi/events | 202 | — | — | false | 25 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 20 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:12:08.833Z | false | 31 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/releases?version=0.0.0-audit.probe3d87bad29c8ca2b1 | 200 | 0 | — | false | 34 | pass | pass |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/releases/cmxabc3p402igig60m4dsnnlo/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/translations | 200 | 0 | — | false | 28 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 23 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 12 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/narration | 200 | — | — | false | 40 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 6 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/coverage | 404 | — | — | — | 28 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 8 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/story-summary | 404 | — | — | — | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 31 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 33 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 28 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T11:12:13.629Z | false | 21 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/analytics-settings | 200 | — | — | false | 364 | pass | pass |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/feedback | 201 | — | 2026-12-05T11:12:14.837Z | false | 17 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/feature-flags | 200 | 49 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxabaoso02fpig60wbdp4cvr&paired=true&online=true | 200 | 1 | 2026-12-05T11:12:15.435Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmxabc0f802i4ig60br1mj5fs | 200 | — | 2026-12-05T11:12:15.435Z | false | 37 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T11:12:16.049Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxabc8tt02j3ig6014xq21a8 | 200 | — | 2026-12-05T11:12:16.049Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxabc0f802i4ig60br1mj5fs | 200 | 1 | 2026-12-05T11:12:16.049Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxabc8tt02j3ig6014xq21a8 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T11:12:17.858Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T11:12:17.858Z | false | 47 | pass | pass |
| GET /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/broadcasts | 200 | 1 | 2026-12-05T11:12:17.858Z | false | 30 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxabca8202jdig601mjrgwfk | 204 | — | — | — | 22 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxabbtx20005igysbq77ylie | 200 | — | 2026-12-05T11:12:19.068Z | false | 24 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T11:12:19.068Z | false | 77 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxabbtx20005igysbq77ylie | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T11:12:14.837Z | false | 30 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxabbtx80007igysx3mngu29 | 200 | — | 2026-12-05T11:11:56.732Z | false | 16 | pass | pass |
| GET /api/v1/me/devices/cmxabc0f802i4ig60br1mj5fs/log-consents | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/me/devices/cmxabc0f802i4ig60br1mj5fs/log-consents | 201 | — | 2026-12-05T11:12:20.871Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmxabc0f802i4ig60br1mj5fs/log-requests | 202 | — | 2026-12-05T11:12:21.482Z | false | 28 | pass | pass |
| GET /api/v1/admin/devices/cmxabc0f802i4ig60br1mj5fs/log-requests | 200 | 1 | 2026-12-05T11:12:21.482Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/log-requests | 200 | 1 | 2026-12-05T11:12:21.482Z | false | 33 | pass | pass |
| POST /api/v1/devices/cmxabc0f802i4ig60br1mj5fs/log-requests/cmxabcd0q02jxig60pwajb9x0/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxabc0f802i4ig60br1mj5fs/log-requests/cmxabcd0q02jxig60pwajb9x0 | 200 | 1 | 2026-12-05T11:12:21.482Z | false | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmxabc0f802i4ig60br1mj5fs/log-consents/cmxabccjr02jtig60gbpshxnf | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 27 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T11:12:24.503Z | false | 50 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T11:12:24.503Z | false | 64 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 16 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 12 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 31 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 29 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 42 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 406 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 7 | 2026-12-05T11:10:51.345Z | false | 27 | pass | pass |
| GET /api/v1/events/cmxaba9xh005tig60ty3ts1pr/briefing?language=et | 200 | 5 | — | false | 33 | pass | pass |
| GET /api/v1/events/cmxaba9xh005tig60ty3ts1pr/briefing?language=en | 200 | 5 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T16:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 192 | 2026-12-04T16:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T16:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T16:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T16:00:00.000Z | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 135 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 47 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 24 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 4 | — | false | 41 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T10:50:22.259Z | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 86 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T11:10:44.482Z | false | 21 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:10:44.485Z | false | 41 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 22 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 21 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 15 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 68 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 66 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 28 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 180 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 21 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:12:36.751Z | — | 41 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T11:12:38.587Z | false | 53 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T11:12:38.620Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/f45ce48f-76db-48ca-b0a7-2f706fc1fc66 | 200 | — | 2026-12-05T11:12:39.184Z | false | 66 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/f45ce48f-76db-48ca-b0a7-2f706fc1fc66/url | 200 | — | 2026-12-05T11:12:39.184Z | false | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=f45ce48f-76db-48ca-b0a7-2f706fc1fc66&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=f45ce48f-76db-48ca-b0a7-2f706fc1fc66&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T11:12:39.184Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/f45ce48f-76db-48ca-b0a7-2f706fc1fc66/url | 200 | — | 2026-12-05T11:12:39.184Z | false | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=f45ce48f-76db-48ca-b0a7-2f706fc1fc66&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxabcosu02kkig60p81er2gt/images | 200 | 1 | 2026-12-05T11:12:40.425Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxabcosu02kkig60p81er2gt/images/f45ce48f-76db-48ca-b0a7-2f706fc1fc66/url | 200 | — | 2026-12-05T11:12:39.184Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/f45ce48f-76db-48ca-b0a7-2f706fc1fc66 | 204 | — | — | — | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:12:42.190Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmxabcosu02kkig60p81er2gt/status | 200 | — | 2026-12-05T11:12:36.751Z | — | 13 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T11:12:36.751Z | false | 10 | pass | pass |
| PATCH /api/v1/me/devices/cmxabcosu02kkig60p81er2gt | 200 | — | 2026-12-05T11:12:36.751Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmxabcosu02kkig60p81er2gt/display-settings | 200 | 11 | — | — | 9 | pass | pass |
| PUT /api/v1/devices/cmxabcosu02kkig60p81er2gt/display-settings | 200 | 11 | — | — | 34 | pass | pass |
| GET /api/v1/devices/cmxabcosu02kkig60p81er2gt/feed | 200 | 86 | 2026-12-05T11:12:43.458Z | false | 893 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxabcosu02kkig60p81er2gt/events | 202 | — | — | — | 91 | pass | pass |
| POST /api/v1/devices/cmxabcosu02kkig60p81er2gt/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T11:12:44.947Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmxabcosu02kkig60p81er2gt/actions | 201 | — | 2026-12-05T11:12:45.544Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmxabcosu02kkig60p81er2gt/actions | 200 | 1 | 2026-12-05T11:12:45.544Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmxabcosu02kkig60p81er2gt/actions/cmxabcvl402kqig603obu17b9/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmxabcosu02kkig60p81er2gt/update?version=7.0.0&channel=stable | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T11:10:47.571Z | false | 18 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T11:10:47.571Z | — | 24 | pass | pass · Unchanged active state. |
| GET /api/v1/s/vC3m7GjvZcuN | 302 | — | — | — | 31 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 7 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 53 | pass | pass |
| DELETE /api/v1/me/devices/cmxabcosu02kkig60p81er2gt | 204 | — | — | — | 38 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 369 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 375 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 441 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 7 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
