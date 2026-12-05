# Isolated mock backend endpoint audit (mock-scenarios-1796459126115-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 70 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 18 | pass | pass |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 413 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 331 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 845 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 7 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T08:25:50.212Z | false | 17 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 331 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T08:25:44.768Z | false | 27 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T08:26:01.166Z | false | 143 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | false | 505 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/i18n/et | 200 | 830 | 2026-12-05T08:26:01.832Z | false | 30 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 830 | — | false | 9 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T08:25:34.132Z | false | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T08:25:34.132Z | false | 17 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 174 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 62 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 85 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 30 | 2026-12-05T08:25:30.033Z | false | 17 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 3 | 2026-12-05T08:25:34.132Z | false | 42 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 11 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T08:26:02.456Z | false | 71 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 129 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T08:26:02.841Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T08:26:02.858Z | false | 16 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T08:26:02.884Z | false | 26 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T08:25:34.132Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T08:26:05.256Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T08:26:05.256Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T08:26:05.419Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa5ejfv0001igscewcspuvx | 200 | — | 2026-12-05T08:26:05.419Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa5ejbb02fsigukg6hhtu65 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa5elnv02fuiguk8ehcdf1x | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa5elnv02fuiguk8ehcdf1x | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 59 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 179 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T08:26:11.928Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T08:25:30.033Z | false | 16 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T08:26:13.128Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T08:26:13.128Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa5epe002fyigukalpm4ssj | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 11 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 46 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T08:25:47.893Z | true | 45 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 17 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 9 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 9 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 8 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 10 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 10 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 8 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T08:25:46.294Z | false | 7 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T07:25:45.053Z | false | 8 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T08:25:45.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T08:25:45.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T08:25:45.053Z | false | 43 | pass | pass |
| GET /api/v1/countries/EE | 200 | 2 | 2026-12-05T08:25:47.893Z | false | 48 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T08:25:34.132Z | false | 20 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T08:20:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T10:15:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T10:25:46.517Z | false | 15 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-05T08:25:45.053Z | false | 16 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T08:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796458800/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T08:26:14.392Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T08:26:14.392Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T08:26:14.392Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa5eqd302g8igukpwbz4skv | 200 | — | 2026-12-05T08:26:14.392Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T08:26:15.637Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmxa5erbo0003igsc2sdtkbke/read | 200 | — | 2026-12-05T08:26:15.637Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T08:26:15.637Z | false | 46 | pass | pass · Replay strictly after Last-Event-ID 9 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T08:26:17.427Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa5espe02gaigukpqvhp3lr | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:26:18.630Z | — | 24 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T08:26:20.490Z | false | 53 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T08:26:21.079Z | false | 36 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/7a2a311d-4ae5-4a77-95ed-7cc32ded8849 | 200 | 0 | 2026-12-05T08:26:21.070Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/bfd62709-9c5d-452a-b607-ba48394204ed | 200 | — | 2026-12-05T08:26:20.490Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/7a2a311d-4ae5-4a77-95ed-7cc32ded8849/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa5etmu02gbigukklb1qxhz/home | 200 | — | 2026-12-05T08:26:21.070Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmxa5etmu02gbigukklb1qxhz/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa5etmu02gbigukklb1qxhz/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T08:26:26.536Z | false | 10 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa5etmu02gbigukklb1qxhz/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa5etmu02gbigukklb1qxhz/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/7a2a311d-4ae5-4a77-95ed-7cc32ded8849 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T08:26:29.558Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T08:26:29.558Z | false | 9 | pass | pass |
| GET /api/v1/households/cmxa5f22d02gdiguk2uexuvds | 200 | 0 | 2026-12-05T08:26:29.558Z | false | 11 | pass | pass |
| PATCH /api/v1/households/cmxa5f22d02gdiguk2uexuvds | 200 | — | 2026-12-05T08:26:29.558Z | false | 46 | pass | pass |
| GET /api/v1/households/cmxa5f22d02gdiguk2uexuvds/space | 200 | — | 2026-12-05T08:26:29.558Z | false | 13 | pass | pass |
| GET /api/v1/households/cmxa5f22d02gdiguk2uexuvds/invites | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/invites | 202 | — | 2026-12-05T08:26:30.776Z | false | 21 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/lists | 201 | — | 2026-12-05T08:26:33.803Z | false | 45 | pass | pass |
| PATCH /api/v1/households/cmxa5f22d02gdiguk2uexuvds/lists/cmxa5f5cb02gfigukez5cnbhc | 200 | — | 2026-12-05T08:26:33.803Z | false | 36 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/lists/cmxa5f5cb02gfigukez5cnbhc/items | 201 | — | 2026-12-05T08:26:35.017Z | false | 38 | pass | pass |
| PATCH /api/v1/households/cmxa5f22d02gdiguk2uexuvds/lists/cmxa5f5cb02gfigukez5cnbhc/items/cmxa5f6a002ghiguke779716n | 200 | — | 2026-12-05T08:26:35.017Z | false | 35 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/notes | 201 | — | 2026-12-05T08:26:36.218Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmxa5f22d02gdiguk2uexuvds/notes/cmxa5f77d02gjiguk6yjzd59z | 200 | — | 2026-12-05T08:26:36.218Z | false | 30 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/reminders | 201 | — | 2026-12-05T08:26:37.445Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmxa5f22d02gdiguk2uexuvds/reminders/cmxa5f85h02gliguks8yeorm9 | 200 | — | 2026-12-05T08:26:37.445Z | false | 27 | pass | pass |
| POST /api/v1/households/cmxa5f22d02gdiguk2uexuvds/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:26:39.273Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmxa5f22d02gdiguk2uexuvds/devices/cmxa5f9k902gmiguk77fievee | 200 | — | 2026-12-05T08:26:29.558Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmxa5f9k902gmiguk77fievee/household | 200 | — | 2026-12-05T08:26:37.445Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmxa5f9k902gmiguk77fievee/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa5f9k902gmiguk77fievee/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/devices/cmxa5f9k902gmiguk77fievee | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T08:26:42.929Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/458d9cff-56a9-48fc-8388-b9d679706c3c | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T08:26:44.145Z | false | 63 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 34 | pass | pass |
| PATCH /api/v1/me/calendars/connections/a96cc4cf-6a55-4758-82b7-fe204bebdb3d | 200 | — | 2026-12-05T08:26:44.145Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/a96cc4cf-6a55-4758-82b7-fe204bebdb3d/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 13 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 12 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/a96cc4cf-6a55-4758-82b7-fe204bebdb3d | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/lists/cmxa5f5cb02gfigukez5cnbhc/items/cmxa5f6a002ghiguke779716n | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/lists/cmxa5f5cb02gfigukez5cnbhc | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/notes/cmxa5f77d02gjiguk6yjzd59z | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds/reminders/cmxa5f85h02gliguks8yeorm9 | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmxa5f22d02gdiguk2uexuvds | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 65 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 79 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 33 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 30 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 38 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 6 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T08:26:55.084Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/49ada146-97ed-4794-830e-3f7afc15205b | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T08:26:56.898Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T08:26:56.898Z | false | 7 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa5fn5t02h2igukqokokgwj/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T08:25:47.793Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa5eds102fliguk4mwltj7w | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-ee754d109f0c8976ed92 | 200 | 1 | 2026-12-05T08:26:52.060Z | false | 33 | pass | pass |
| PATCH /api/v1/admin/users/cmxa5fjfg0004igsc97qjyhq5 | 200 | — | 2026-12-05T08:26:52.060Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmxa5fjfg0004igsc97qjyhq5 | 200 | — | 2026-12-05T08:26:52.060Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 33 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T04:25:46.863Z | false | 45 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T08:25:46.858Z | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 31 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T08:26:59.922Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T08:26:59.932Z | false | 86 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa5eds102fliguk4mwltj7w | 200 | 24 | 2026-12-05T08:27:00.034Z | false | 34 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 27 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:27:00.522Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T08:25:47.835Z | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T08:27:02.336Z | false | 22 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa5frcw02i5iguksulytguo | 200 | — | 2026-12-05T08:27:02.336Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmxa5frcw02i5iguksulytguo/results | 200 | 0 | 2026-12-05T08:27:02.336Z | false | 28 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/me/experiments/cmxa5frcw02i5iguksulytguo/events | 202 | — | — | false | 16 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/experiments/cmxa5frcw02i5iguksulytguo/events | 202 | — | — | false | 26 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 21 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T08:27:04.196Z | false | 39 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/releases?version=0.0.0-audit.probee88a695ca4d964bc | 200 | 0 | — | false | 29 | pass | pass |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/releases/cmxa5ft8j02icigukbqg6fw2q/seen | 404 | — | — | — | 18 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 15 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/translations | 200 | 0 | — | false | 38 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 18 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/narration | 200 | — | — | false | 47 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 10 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 8 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/coverage | 404 | — | — | — | 37 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 10 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 9 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/story-summary | 404 | — | — | — | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 22 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 40 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 36 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T08:27:09.014Z | false | 36 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/analytics-settings | 200 | — | — | false | 50 | pass | pass |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/analytics/events | 202 | — | — | false | 42 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/feedback | 201 | — | 2026-12-05T08:27:10.223Z | false | 27 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/feature-flags | 200 | 49 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa5eds102fliguk4mwltj7w&paired=true&online=true | 200 | 1 | 2026-12-05T08:27:10.827Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmxa5fpyi02i0iguki1x2bkqw | 200 | — | 2026-12-05T08:27:10.827Z | false | 24 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T08:27:11.434Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa5fydm02iziguk55dm6e51 | 200 | — | 2026-12-05T08:27:11.434Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa5fpyi02i0iguki1x2bkqw | 200 | 1 | 2026-12-05T08:27:11.434Z | false | 25 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa5fydm02iziguk55dm6e51 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T08:27:13.239Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T08:27:13.239Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/broadcasts | 200 | 1 | 2026-12-05T08:27:13.239Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa5fzrr02j9igukk2n36osn | 204 | — | — | — | 25 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa5fjfl0005igscviww1onh | 200 | — | 2026-12-05T08:27:14.454Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T08:27:14.454Z | false | 24 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa5fjfl0005igscviww1onh | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T08:27:10.223Z | false | 47 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa5fjfq0007igsc4ke3lob4 | 200 | — | 2026-12-05T08:26:52.070Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmxa5fpyi02i0iguki1x2bkqw/log-consents | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/devices/cmxa5fpyi02i0iguki1x2bkqw/log-consents | 201 | — | 2026-12-05T08:27:16.257Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmxa5fpyi02i0iguki1x2bkqw/log-requests | 202 | — | 2026-12-05T08:27:16.867Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmxa5fpyi02i0iguki1x2bkqw/log-requests | 200 | 1 | 2026-12-05T08:27:16.867Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/log-requests | 200 | 1 | 2026-12-05T08:27:16.867Z | false | 28 | pass | pass |
| POST /api/v1/devices/cmxa5fpyi02i0iguki1x2bkqw/log-requests/cmxa5g2kj02jtigukn93bywa7/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa5fpyi02i0iguki1x2bkqw/log-requests/cmxa5g2kj02jtigukn93bywa7 | 200 | 1 | 2026-12-05T08:27:16.867Z | false | 18 | pass | pass |
| DELETE /api/v1/me/devices/cmxa5fpyi02i0iguki1x2bkqw/log-consents/cmxa5g23l02jpigukpvxht606 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 26 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T08:27:19.889Z | false | 62 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T08:27:19.889Z | false | 64 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 27 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 17 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 43 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 637 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 4 | 2026-12-05T08:25:47.893Z | false | 31 | pass | pass |
| GET /api/v1/events/cmxa5e3hd005uiguk4eujyfwo/briefing?language=et | 200 | 4 | — | false | 35 | pass | pass |
| GET /api/v1/events/cmxa5e3hd005uiguk4eujyfwo/briefing?language=en | 200 | 4 | — | false | 33 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-05T08:25:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 256 | 2026-12-05T08:25:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T14:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 153 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 87 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 29 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 10 | — | false | 64 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T08:05:34.132Z | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 86 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T08:25:44.924Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T08:25:44.928Z | false | 36 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 38 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 18 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 18 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 59 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 47 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 39 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 142 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 16 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T08:27:32.451Z | — | 26 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T08:27:34.273Z | false | 34 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T08:27:34.286Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/719e3a80-6359-4e1e-9245-8628724ce576 | 200 | — | 2026-12-05T08:27:34.858Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/719e3a80-6359-4e1e-9245-8628724ce576/url | 200 | — | 2026-12-05T08:27:34.858Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=719e3a80-6359-4e1e-9245-8628724ce576&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=719e3a80-6359-4e1e-9245-8628724ce576&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T08:27:34.858Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/719e3a80-6359-4e1e-9245-8628724ce576/url | 200 | — | 2026-12-05T08:27:34.858Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=719e3a80-6359-4e1e-9245-8628724ce576&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa5gelf02kgigukob8oj24d/images | 200 | 1 | 2026-12-05T08:27:36.107Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa5gelf02kgigukob8oj24d/images/719e3a80-6359-4e1e-9245-8628724ce576/url | 200 | — | 2026-12-05T08:27:34.858Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/719e3a80-6359-4e1e-9245-8628724ce576 | 204 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T08:27:37.896Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmxa5gelf02kgigukob8oj24d/status | 200 | — | 2026-12-05T08:27:32.451Z | — | 10 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T08:27:32.451Z | false | 8 | pass | pass |
| PATCH /api/v1/me/devices/cmxa5gelf02kgigukob8oj24d | 200 | — | 2026-12-05T08:27:32.451Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmxa5gelf02kgigukob8oj24d/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| PUT /api/v1/devices/cmxa5gelf02kgigukob8oj24d/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmxa5gelf02kgigukob8oj24d/feed | 200 | 87 | 2026-12-05T08:27:39.150Z | false | 644 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa5gelf02kgigukob8oj24d/events | 202 | — | — | — | 57 | pass | pass |
| POST /api/v1/devices/cmxa5gelf02kgigukob8oj24d/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T08:27:40.396Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa5gelf02kgigukob8oj24d/actions | 201 | — | 2026-12-05T08:27:40.998Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmxa5gelf02kgigukob8oj24d/actions | 200 | 1 | 2026-12-05T08:27:40.998Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa5gelf02kgigukob8oj24d/actions/cmxa5gl6u02kmiguk1hcqwmqh/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmxa5gelf02kgigukob8oj24d/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T08:25:46.282Z | false | 14 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T08:25:46.282Z | — | 22 | pass | pass · Unchanged active state. |
| GET /api/v1/s/T3jubzlxuUA0 | 302 | — | — | — | 28 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 44 | pass | pass |
| DELETE /api/v1/me/devices/cmxa5gelf02kgigukob8oj24d | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 385 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 382 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 394 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
