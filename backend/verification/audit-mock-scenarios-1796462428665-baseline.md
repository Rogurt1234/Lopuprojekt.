# Isolated mock backend endpoint audit (mock-scenarios-1796462428665-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 152 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 45 | pass | pass |
| GET /health/ready | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 784 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 567 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 1274 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 21 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 20 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 502 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T09:20:51.390Z | false | 37 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 493 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T09:21:06.874Z | false | 56 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T09:21:11.662Z | false | 193 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | false | 1008 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T09:21:12.940Z | false | 64 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 14 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 11 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 18 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T09:20:35.727Z | false | 43 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T09:20:35.727Z | false | 36 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 38 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 58 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 54 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 105 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 192 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 27 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T09:20:31.970Z | false | 29 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 12 | pass | pass |
| GET /api/v1/news/stories | 200 | 3 | 2026-12-05T09:20:35.727Z | false | 56 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 22 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T09:21:13.866Z | false | 160 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 12 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 49 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 16 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 18 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 29 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 18 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 21 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 32 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 16 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 159 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 7 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T09:21:14.476Z | false | 23 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T09:21:14.500Z | false | 25 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T09:21:14.537Z | false | 35 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 43 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 59 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T09:20:35.727Z | — | 13 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T09:21:16.898Z | — | 40 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T09:21:16.898Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T09:21:17.135Z | false | 19 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa7diry0001igloqgpr9bqq | 200 | — | 2026-12-05T09:21:17.135Z | — | 38 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa7dild02fsigdonn8m0bda | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 27 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa7dkxc02fuigdo70mhbb7f | 200 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa7dkxc02fuigdo70mhbb7f | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 67 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 57 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 9 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 45 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 265 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T09:21:23.566Z | — | 22 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T09:20:31.970Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T09:21:24.784Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T09:21:24.784Z | — | 8 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa7doog02fyigdokpa4zfxf | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 31 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 5 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T09:20:49.096Z | true | 67 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 19 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 14 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 13 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 16 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 17 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 16 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T09:20:47.519Z | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T08:20:46.290Z | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T09:20:46.000Z | false | 15 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T09:20:46.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 34 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T09:20:46.290Z | false | 57 | pass | pass |
| GET /api/v1/countries/EE | 200 | 2 | 2026-12-05T09:20:49.096Z | false | 67 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T09:20:35.727Z | false | 25 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 13 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 15 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T09:20:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T11:15:00.000Z | false | 17 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T11:20:47.732Z | false | 20 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 10 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T09:20:46.290Z | false | 19 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 22 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T09:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T09:20:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796462400/0/0/0.png | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T09:21:26.271Z | — | 23 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T09:21:26.271Z | false | 9 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T09:21:26.271Z | — | 16 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa7dptr02g8igdo61y86j7j | 200 | — | 2026-12-05T09:21:26.271Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T09:21:27.510Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmxa7dqs60003iglocsyzd9ox/read | 200 | — | 2026-12-05T09:21:27.510Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T09:21:27.510Z | false | 28 | pass | pass · Replay strictly after Last-Event-ID 9 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T09:21:29.290Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa7ds5m02gaigdoezxanfnv | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:21:30.499Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T09:21:32.337Z | false | 49 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T09:21:32.928Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/c2dbc243-64e4-4769-9016-c07b64abacbe | 200 | 0 | 2026-12-05T09:21:32.921Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/5f81797c-932e-4cba-8d73-b7601669d652 | 200 | — | 2026-12-05T09:21:32.337Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/c2dbc243-64e4-4769-9016-c07b64abacbe/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa7dt3702gbigdohttzpkkv/home | 200 | — | 2026-12-05T09:21:32.921Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa7dt3702gbigdohttzpkkv/home/actions | 409 | — | — | — | 27 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa7dt3702gbigdohttzpkkv/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T09:21:38.380Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa7dt3702gbigdohttzpkkv/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa7dt3702gbigdohttzpkkv/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/c2dbc243-64e4-4769-9016-c07b64abacbe | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T09:21:41.417Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T09:21:41.417Z | false | 6 | pass | pass |
| GET /api/v1/households/cmxa7e1ih02gdigdogq6ar418 | 200 | 0 | 2026-12-05T09:21:41.417Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmxa7e1ih02gdigdogq6ar418 | 200 | — | 2026-12-05T09:21:41.417Z | false | 26 | pass | pass |
| GET /api/v1/households/cmxa7e1ih02gdigdogq6ar418/space | 200 | — | 2026-12-05T09:21:41.417Z | false | 8 | pass | pass |
| GET /api/v1/households/cmxa7e1ih02gdigdogq6ar418/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/invites | 202 | — | 2026-12-05T09:21:42.632Z | false | 17 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/members/missing | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/lists | 201 | — | 2026-12-05T09:21:45.648Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmxa7e1ih02gdigdogq6ar418/lists/cmxa7e4rz02gfigdo1mgn2jmi | 200 | — | 2026-12-05T09:21:45.648Z | false | 27 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/lists/cmxa7e4rz02gfigdo1mgn2jmi/items | 201 | — | 2026-12-05T09:21:46.860Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmxa7e1ih02gdigdogq6ar418/lists/cmxa7e4rz02gfigdo1mgn2jmi/items/cmxa7e5pn02ghigdof02vhyd8 | 200 | — | 2026-12-05T09:21:46.860Z | false | 29 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/notes | 201 | — | 2026-12-05T09:21:48.086Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmxa7e1ih02gdigdogq6ar418/notes/cmxa7e6np02gjigdoci28e0fd | 200 | — | 2026-12-05T09:21:48.086Z | false | 28 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/reminders | 201 | — | 2026-12-05T09:21:49.292Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmxa7e1ih02gdigdogq6ar418/reminders/cmxa7e7l802gligdoqbihjpka | 200 | — | 2026-12-05T09:21:49.292Z | false | 30 | pass | pass |
| POST /api/v1/households/cmxa7e1ih02gdigdogq6ar418/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:21:51.104Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmxa7e1ih02gdigdogq6ar418/devices/cmxa7e8zk02gmigdohcebbcvo | 200 | — | 2026-12-05T09:21:41.417Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmxa7e8zk02gmigdohcebbcvo/household | 200 | — | 2026-12-05T09:21:49.292Z | false | 29 | pass | pass |
| GET /api/v1/devices/cmxa7e8zk02gmigdohcebbcvo/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmxa7e8zk02gmigdohcebbcvo/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/devices/cmxa7e8zk02gmigdohcebbcvo | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T09:21:54.758Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/72306abd-e9e0-4b2f-ae48-7bba0e3e0e4a | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T09:21:55.979Z | false | 73 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 42 | pass | pass |
| PATCH /api/v1/me/calendars/connections/dba745a1-fd20-44be-bf04-f5a1c17e0176 | 200 | — | 2026-12-05T09:21:55.979Z | false | 33 | pass | pass |
| POST /api/v1/me/calendars/connections/dba745a1-fd20-44be-bf04-f5a1c17e0176/events | 503 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 20 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 10 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/dba745a1-fd20-44be-bf04-f5a1c17e0176 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/lists/cmxa7e4rz02gfigdo1mgn2jmi/items/cmxa7e5pn02ghigdof02vhyd8 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/lists/cmxa7e4rz02gfigdo1mgn2jmi | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/notes/cmxa7e6np02gjigdoci28e0fd | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418/reminders/cmxa7e7l802gligdoqbihjpka | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmxa7e1ih02gdigdogq6ar418 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 19 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 20 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 52 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 37 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T09:22:06.863Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/9845ccbc-7242-4b36-917c-cd84d8303107 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T09:22:08.677Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T09:22:08.677Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa7emjp02h2igdoc72iv80r/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T09:20:48.999Z | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa7dbi702fligdo6q5hqx9x | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-1dab0bf77f41be691a35 | 200 | 1 | 2026-12-05T09:22:03.852Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmxa7eito0004iglos2g4y5xc | 200 | — | 2026-12-05T09:22:03.852Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmxa7eito0004iglos2g4y5xc | 200 | — | 2026-12-05T09:22:03.852Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 25 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T05:20:48.077Z | false | 44 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T09:20:48.072Z | false | 11 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 31 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T09:22:11.709Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T09:22:11.718Z | false | 52 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa7dbi702fligdo6q5hqx9x | 200 | 24 | 2026-12-05T09:22:11.776Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 27 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:22:12.309Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T09:20:49.036Z | false | 14 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T09:22:14.134Z | false | 22 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa7eqra02i5igdoe5zievt1 | 200 | — | 2026-12-05T09:22:14.134Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmxa7eqra02i5igdoe5zievt1/results | 200 | 0 | 2026-12-05T09:22:14.134Z | false | 29 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/me/experiments/cmxa7eqra02i5igdoe5zievt1/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/experiments/cmxa7eqra02i5igdoe5zievt1/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 14 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T09:22:15.975Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/releases?version=0.0.0-audit.probe88db6460d06e607e | 200 | 0 | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/releases/cmxa7esmu02icigdodbg96zp8/seen | 404 | — | — | — | 19 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/translations | 200 | 0 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 17 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/narration | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 6 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/coverage | 404 | — | — | — | 24 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/story-summary | 404 | — | — | — | 22 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 27 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T09:22:20.822Z | false | 18 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/analytics-settings | 200 | — | — | false | 398 | pass | pass |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/feedback | 201 | — | 2026-12-05T09:22:22.039Z | false | 17 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/feature-flags | 200 | 49 | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/heartbeat | 200 | 0 | — | — | 20 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa7dbi702fligdo6q5hqx9x&paired=true&online=true | 200 | 1 | 2026-12-05T09:22:22.650Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmxa7epck02i0igdo3q3s2jk5 | 200 | — | 2026-12-05T09:22:22.650Z | false | 20 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T09:22:23.269Z | false | 30 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa7ext102izigdohi14o91g | 200 | — | 2026-12-05T09:22:23.269Z | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa7epck02i0igdo3q3s2jk5 | 200 | 1 | 2026-12-05T09:22:23.269Z | false | 28 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa7ext102izigdohi14o91g | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T09:22:25.083Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T09:22:25.083Z | false | 51 | pass | pass |
| GET /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/broadcasts | 200 | 1 | 2026-12-05T09:22:25.083Z | false | 25 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa7ez7f02j9igdo5dbylfuz | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa7eitt0005iglobge2dvl2 | 200 | — | 2026-12-05T09:22:26.292Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T09:22:26.292Z | false | 36 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa7eitt0005iglobge2dvl2 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T09:22:22.039Z | false | 72 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa7eiud0007igloxb4w7n1o | 200 | — | 2026-12-05T09:22:03.877Z | false | 20 | pass | pass |
| GET /api/v1/me/devices/cmxa7epck02i0igdo3q3s2jk5/log-consents | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/devices/cmxa7epck02i0igdo3q3s2jk5/log-consents | 201 | — | 2026-12-05T09:22:28.104Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmxa7epck02i0igdo3q3s2jk5/log-requests | 202 | — | 2026-12-05T09:22:28.720Z | false | 21 | pass | pass |
| GET /api/v1/admin/devices/cmxa7epck02i0igdo3q3s2jk5/log-requests | 200 | 1 | 2026-12-05T09:22:28.720Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/log-requests | 200 | 1 | 2026-12-05T09:22:28.720Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa7epck02i0igdo3q3s2jk5/log-requests/cmxa7f20g02jtigdogij4c6ep/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa7epck02i0igdo3q3s2jk5/log-requests/cmxa7f20g02jtigdogij4c6ep | 200 | 1 | 2026-12-05T09:22:28.720Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmxa7epck02i0igdo3q3s2jk5/log-consents/cmxa7f1jb02jpigdobjblvp75 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 24 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T09:22:31.759Z | false | 38 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T09:22:31.759Z | false | 46 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 15 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 21 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 27 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 34 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 321 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 4 | 2026-12-05T09:20:49.096Z | false | 31 | pass | pass |
| GET /api/v1/events/cmxa7cuqs005uigdouul6hgpr/briefing?language=et | 200 | 4 | — | false | 30 | pass | pass |
| GET /api/v1/events/cmxa7cuqs005uigdouul6hgpr/briefing?language=en | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T09:20:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T09:20:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 86 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 53 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 16 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 33 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T09:00:35.727Z | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 80 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T09:20:46.168Z | false | 23 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T09:20:46.172Z | false | 37 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 33 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 17 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 59 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 61 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 37 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 140 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 11 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 18 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 24 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T09:22:43.809Z | — | 27 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T09:22:45.640Z | false | 30 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T09:22:45.652Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/4b9172ba-3631-4817-94c1-ab48e809a62c | 200 | — | 2026-12-05T09:22:46.238Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/4b9172ba-3631-4817-94c1-ab48e809a62c/url | 200 | — | 2026-12-05T09:22:46.238Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=4b9172ba-3631-4817-94c1-ab48e809a62c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=4b9172ba-3631-4817-94c1-ab48e809a62c&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T09:22:46.238Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/4b9172ba-3631-4817-94c1-ab48e809a62c/url | 200 | — | 2026-12-05T09:22:46.238Z | false | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=4b9172ba-3631-4817-94c1-ab48e809a62c&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/images | 200 | 1 | 2026-12-05T09:22:47.482Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/images/4b9172ba-3631-4817-94c1-ab48e809a62c/url | 200 | — | 2026-12-05T09:22:46.238Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/4b9172ba-3631-4817-94c1-ab48e809a62c | 204 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T09:22:49.280Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/status | 200 | — | 2026-12-05T09:22:43.809Z | — | 11 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T09:22:43.809Z | false | 7 | pass | pass |
| PATCH /api/v1/me/devices/cmxa7fdnl02kgigdojbbdxqw4 | 200 | — | 2026-12-05T09:22:43.809Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/display-settings | 200 | 11 | — | — | 32 | pass | pass |
| GET /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/feed | 200 | 87 | 2026-12-05T09:22:50.534Z | false | 660 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/events | 202 | — | — | — | 63 | pass | pass |
| POST /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T09:22:51.787Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/actions | 201 | — | 2026-12-05T09:22:52.386Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/actions | 200 | 1 | 2026-12-05T09:22:52.386Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/actions/cmxa7fk9t02kmigdok2my9ugs/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmxa7fdnl02kgigdojbbdxqw4/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T09:20:47.508Z | false | 14 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T09:20:47.508Z | — | 23 | pass | pass · Unchanged active state. |
| GET /api/v1/s/BvQ9z46FzoxT | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 46 | pass | pass |
| DELETE /api/v1/me/devices/cmxa7fdnl02kgigdojbbdxqw4 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 306 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 294 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 316 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
