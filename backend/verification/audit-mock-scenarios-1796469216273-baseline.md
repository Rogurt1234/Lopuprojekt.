# Isolated mock backend endpoint audit (mock-scenarios-1796469216273-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 71 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 12 | pass | pass |
| GET /health/ready | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 375 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 63 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 11 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 8 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 309 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:14:01.908Z | false | 16 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 331 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:13:56.901Z | false | 43 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:14:13.297Z | false | 120 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | true | 423 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | true | 13 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | true | 15 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | true | 12 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:14:13.859Z | false | 35 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 8 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 12 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 9 | 2026-12-05T11:13:40.041Z | false | 21 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:13:40.041Z | false | 17 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 21 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 29 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 25 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 89 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 49 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 7 | 2026-12-05T11:13:40.041Z | false | 18 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 9 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 3 | 2026-12-05T11:14:14.328Z | false | 70 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 18 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 123 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 5 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:14:14.709Z | false | 16 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:14:14.736Z | false | 26 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:14:14.752Z | false | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:13:40.041Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:14:17.122Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:14:17.122Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:14:17.298Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmxabeudt0001igz4efv769ui | 200 | — | 2026-12-05T11:14:17.298Z | — | 29 | pass | pass |
| DELETE /api/v1/me/alerts/cmxabeu8y02fwig0wux7wjcze | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmxabewlj02fyig0w13b6bt7f | 200 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxabewlj02fyig0w13b6bt7f | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 51 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 8 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 167 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:14:23.799Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:10:40.041Z | false | 16 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:14:25.020Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:14:25.020Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxabf0cb02g2ig0wshc9u817 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 30 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 6 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:13:59.747Z | true | 68 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 23 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 14 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 13 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 16 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 16 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 14 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:13:58.243Z | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:13:40.041Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:13:40.000Z | false | 16 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:13:40.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 17 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:13:40.041Z | false | 71 | pass | pass |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T11:13:59.747Z | false | 57 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:13:40.041Z | false | 27 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | false | 16 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:13:58.438Z | false | 24 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 10 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T16:00:00.000Z | false | 26 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 12 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 37 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:10:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796469000/0/0/0.png | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:14:26.514Z | — | 21 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:14:26.514Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:14:26.514Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxabf1hu02gcig0wrcbvccl4 | 200 | — | 2026-12-05T11:14:26.514Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:14:27.783Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmxabf2h20003igz4ory9pj2k/read | 200 | — | 2026-12-05T11:14:27.783Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:14:27.783Z | false | 44 | pass | pass · Replay strictly after Last-Event-ID 9 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:14:29.566Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxabf3um02geig0wnl4hs0yu | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:14:30.789Z | — | 30 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:14:32.627Z | false | 43 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:14:33.225Z | false | 38 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/73b636b1-5a43-4466-93e8-2f70f8d1809c | 200 | 0 | 2026-12-05T11:14:33.215Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/bd3c8de9-9ef0-4561-abaa-273bb1f42c05 | 200 | — | 2026-12-05T11:14:32.627Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/73b636b1-5a43-4466-93e8-2f70f8d1809c/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxabf4sk02gfig0wac1tjiab/home | 200 | — | 2026-12-05T11:14:33.215Z | false | 29 | pass | pass |
| POST /api/v1/devices/cmxabf4sk02gfig0wac1tjiab/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxabf4sk02gfig0wac1tjiab/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:14:38.626Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxabf4sk02gfig0wac1tjiab/home-commands/claim | 200 | — | — | false | 21 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxabf4sk02gfig0wac1tjiab/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/73b636b1-5a43-4466-93e8-2f70f8d1809c | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:14:41.642Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:14:41.642Z | false | 9 | pass | pass |
| GET /api/v1/households/cmxabfd6102ghig0wuhhmjb5k | 200 | 0 | 2026-12-05T11:14:41.642Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmxabfd6102ghig0wuhhmjb5k | 200 | — | 2026-12-05T11:14:41.642Z | false | 32 | pass | pass |
| GET /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/space | 200 | — | 2026-12-05T11:14:41.642Z | false | 19 | pass | pass |
| GET /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/invites | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/invites | 202 | — | 2026-12-05T11:14:42.866Z | false | 25 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/lists | 201 | — | 2026-12-05T11:14:45.872Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/lists/cmxabfgfj02gjig0wjf7ymuzy | 200 | — | 2026-12-05T11:14:45.872Z | false | 38 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/lists/cmxabfgfj02gjig0wjf7ymuzy/items | 201 | — | 2026-12-05T11:14:47.079Z | false | 44 | pass | pass |
| PATCH /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/lists/cmxabfgfj02gjig0wjf7ymuzy/items/cmxabfhd302glig0wsrn3sa0z | 200 | — | 2026-12-05T11:14:47.079Z | false | 46 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/notes | 201 | — | 2026-12-05T11:14:48.289Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/notes/cmxabfiao02gnig0w9wkb45aj | 200 | — | 2026-12-05T11:14:48.289Z | false | 41 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/reminders | 201 | — | 2026-12-05T11:14:49.499Z | false | 50 | pass | pass |
| PATCH /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/reminders/cmxabfj8b02gpig0wqex0fo9c | 200 | — | 2026-12-05T11:14:49.499Z | false | 48 | pass | pass |
| POST /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/notices/missing/read | 404 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:14:51.303Z | — | 26 | pass | pass |
| PUT /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/devices/cmxabfkmf02gqig0w3909y06z | 200 | — | 2026-12-05T11:14:41.642Z | false | 50 | pass | pass |
| GET /api/v1/devices/cmxabfkmf02gqig0w3909y06z/household | 200 | — | 2026-12-05T11:14:49.499Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmxabfkmf02gqig0w3909y06z/agenda | 200 | 0 | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmxabfkmf02gqig0w3909y06z/household/actions | 200 | — | — | false | 58 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/devices/cmxabfkmf02gqig0w3909y06z | 204 | — | — | — | 43 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:14:54.938Z | false | 52 | pass | pass |
| DELETE /api/v1/me/parcels/e2b76115-18ec-40ed-967f-57000615024f | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:14:56.142Z | false | 91 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 55 | pass | pass |
| PATCH /api/v1/me/calendars/connections/d29e1061-a132-4809-a57b-b9a94e4f0f7c | 200 | — | 2026-12-05T11:14:56.142Z | false | 44 | pass | pass |
| POST /api/v1/me/calendars/connections/d29e1061-a132-4809-a57b-b9a94e4f0f7c/events | 503 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 22 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 9 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 17 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 9 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d29e1061-a132-4809-a57b-b9a94e4f0f7c | 204 | — | — | — | 38 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/lists/cmxabfgfj02gjig0wjf7ymuzy/items/cmxabfhd302glig0wsrn3sa0z | 204 | — | — | — | 51 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/lists/cmxabfgfj02gjig0wjf7ymuzy | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/notes/cmxabfiao02gnig0w9wkb45aj | 204 | — | — | — | 40 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k/reminders/cmxabfj8b02gpig0wqex0fo9c | 204 | — | — | — | 42 | pass | pass |
| DELETE /api/v1/households/cmxabfd6102ghig0wuhhmjb5k | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 96 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 94 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 94 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 95 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 124 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 6 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 19 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 20 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 43 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 24 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 53 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 65 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 57 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 7 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 25 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:15:07.045Z | false | 37 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/def5b156-5da6-4dea-af0e-e4f9fdfc3011 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:15:08.857Z | false | 31 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:15:08.857Z | false | 10 | pass | pass |
| PUT /api/v1/admin/feedback/cmxabfy6102h6ig0w49cfwuu9/label | 200 | — | — | false | 29 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:13:59.636Z | false | 45 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxabepd102fpig0wrmu9jmul | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-49d319af932d37250687 | 200 | 1 | 2026-12-05T11:15:04.023Z | false | 33 | pass | pass |
| PATCH /api/v1/admin/users/cmxabfufr0004igz41m24ev62 | 200 | — | 2026-12-05T11:15:04.023Z | false | 31 | pass | pass |
| PATCH /api/v1/admin/users/cmxabfufr0004igz41m24ev62 | 200 | — | 2026-12-05T11:15:04.023Z | false | 31 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 39 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:13:58.734Z | false | 69 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:13:58.729Z | false | 21 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 18 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 33 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:15:11.904Z | false | 27 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:15:11.920Z | false | 84 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxabepd102fpig0wrmu9jmul | 200 | 24 | 2026-12-05T11:15:12.017Z | false | 37 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:15:12.499Z | — | 28 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:13:59.691Z | false | 23 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:15:14.325Z | false | 31 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxabg2dx02i9ig0wxdr9r335 | 200 | — | 2026-12-05T11:15:14.325Z | false | 42 | pass | pass |
| GET /api/v1/admin/experiments/cmxabg2dx02i9ig0wxdr9r335/results | 200 | 0 | 2026-12-05T11:15:14.325Z | false | 42 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 27 | pass | pass |
| POST /api/v1/me/experiments/cmxabg2dx02i9ig0wxdr9r335/events | 202 | — | — | false | 23 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/experiments | 200 | 0 | — | false | 29 | pass | pass |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/experiments/cmxabg2dx02i9ig0wxdr9r335/events | 202 | — | — | false | 24 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 22 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:15:16.172Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/releases?version=0.0.0-audit.probe1b476298fe5d46d2 | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/releases/cmxabg49102igig0wg75drtuu/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/translations | 200 | 0 | — | false | 30 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 26 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 14 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/narration | 200 | — | — | false | 47 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 8 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 9 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/coverage | 404 | — | — | — | 45 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 14 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 9 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/story-summary | 404 | — | — | — | 34 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 25 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 41 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 33 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T11:15:20.971Z | false | 26 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/analytics-settings | 200 | — | — | false | 587 | pass | pass |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/analytics/events | 202 | — | — | false | 39 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/feedback | 201 | — | 2026-12-05T11:15:22.198Z | false | 27 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/feature-flags | 200 | 49 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxabepd102fpig0wrmu9jmul&paired=true&online=true | 200 | 1 | 2026-12-05T11:15:22.803Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmxabg0z702i4ig0wg1ee2lzg | 200 | — | 2026-12-05T11:15:22.803Z | false | 28 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T11:15:23.421Z | false | 34 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxabg9el02j3ig0w02a29r55 | 200 | — | 2026-12-05T11:15:23.421Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxabg0z702i4ig0wg1ee2lzg | 200 | 1 | 2026-12-05T11:15:23.421Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxabg9el02j3ig0w02a29r55 | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T11:15:25.236Z | false | 30 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T11:15:25.236Z | false | 63 | pass | pass |
| GET /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/broadcasts | 200 | 1 | 2026-12-05T11:15:25.236Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxabgasz02jdig0w6p9z6fw9 | 204 | — | — | — | 22 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxabfufy0005igz4lzj6qx1q | 200 | — | 2026-12-05T11:15:26.462Z | false | 33 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T11:15:26.462Z | false | 30 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxabfufy0005igz4lzj6qx1q | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T11:15:22.198Z | false | 98 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxabfug40007igz4x7tda3yo | 200 | — | 2026-12-05T11:15:04.036Z | false | 26 | pass | pass |
| GET /api/v1/me/devices/cmxabg0z702i4ig0wg1ee2lzg/log-consents | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/me/devices/cmxabg0z702i4ig0wg1ee2lzg/log-consents | 201 | — | 2026-12-05T11:15:28.281Z | false | 22 | pass | pass |
| POST /api/v1/admin/devices/cmxabg0z702i4ig0wg1ee2lzg/log-requests | 202 | — | 2026-12-05T11:15:28.891Z | false | 33 | pass | pass |
| GET /api/v1/admin/devices/cmxabg0z702i4ig0wg1ee2lzg/log-requests | 200 | 1 | 2026-12-05T11:15:28.891Z | false | 26 | pass | pass |
| GET /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/log-requests | 200 | 1 | 2026-12-05T11:15:28.891Z | false | 32 | pass | pass |
| POST /api/v1/devices/cmxabg0z702i4ig0wg1ee2lzg/log-requests/cmxabgdmj02jxig0wta8hftmg/result | 200 | — | — | false | 28 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxabg0z702i4ig0wg1ee2lzg/log-requests/cmxabgdmj02jxig0wta8hftmg | 200 | 1 | 2026-12-05T11:15:28.891Z | false | 20 | pass | pass |
| DELETE /api/v1/me/devices/cmxabg0z702i4ig0wg1ee2lzg/log-consents/cmxabgd5k02jtig0wu5xrw9b4 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 33 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T11:15:31.906Z | false | 73 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T11:15:31.906Z | false | 91 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 29 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 32 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 47 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 525 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 7 | 2026-12-05T11:13:59.747Z | false | 30 | pass | pass |
| GET /api/v1/events/cmxabeemb005tig0wdphjdmol/briefing?language=et | 200 | 5 | — | false | 36 | pass | pass |
| GET /api/v1/events/cmxabeemb005tig0wdphjdmol/briefing?language=en | 200 | 5 | — | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T16:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 192 | 2026-12-04T16:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T16:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T16:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T16:00:00.000Z | false | 31 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 159 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 114 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 29 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 4 | — | false | 101 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T10:53:40.041Z | false | 30 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 104 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T11:13:57.016Z | false | 40 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:13:57.019Z | false | 71 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 52 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 32 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 11 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 26 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 15 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 71 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 70 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 280 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 101 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 228 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 71 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 62 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 322 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 18 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 25 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 22 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:15:44.565Z | — | 23 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T11:15:46.403Z | false | 40 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T11:15:46.421Z | false | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/31f00c7a-10a5-4bed-8625-784e995a42f9 | 200 | — | 2026-12-05T11:15:46.992Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/31f00c7a-10a5-4bed-8625-784e995a42f9/url | 200 | — | 2026-12-05T11:15:46.992Z | false | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=31f00c7a-10a5-4bed-8625-784e995a42f9&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=31f00c7a-10a5-4bed-8625-784e995a42f9&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T11:15:46.992Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/31f00c7a-10a5-4bed-8625-784e995a42f9/url | 200 | — | 2026-12-05T11:15:46.992Z | false | 26 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=31f00c7a-10a5-4bed-8625-784e995a42f9&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxabgppx02kkig0wzbvyy174/images | 200 | 1 | 2026-12-05T11:15:48.251Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxabgppx02kkig0wzbvyy174/images/31f00c7a-10a5-4bed-8625-784e995a42f9/url | 200 | — | 2026-12-05T11:15:46.992Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/31f00c7a-10a5-4bed-8625-784e995a42f9 | 204 | — | — | — | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:15:50.027Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmxabgppx02kkig0wzbvyy174/status | 200 | — | 2026-12-05T11:15:44.565Z | — | 13 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T11:15:44.565Z | false | 8 | pass | pass |
| PATCH /api/v1/me/devices/cmxabgppx02kkig0wzbvyy174 | 200 | — | 2026-12-05T11:15:44.565Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmxabgppx02kkig0wzbvyy174/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| PUT /api/v1/devices/cmxabgppx02kkig0wzbvyy174/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmxabgppx02kkig0wzbvyy174/feed | 200 | 86 | 2026-12-05T11:15:51.280Z | false | 896 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxabgppx02kkig0wzbvyy174/events | 202 | — | — | — | 97 | pass | pass |
| POST /api/v1/devices/cmxabgppx02kkig0wzbvyy174/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T11:15:52.788Z | false | 18 | pass | pass |
| POST /api/v1/devices/cmxabgppx02kkig0wzbvyy174/actions | 201 | — | 2026-12-05T11:15:53.396Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmxabgppx02kkig0wzbvyy174/actions | 200 | 1 | 2026-12-05T11:15:53.396Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmxabgppx02kkig0wzbvyy174/actions/cmxabgwj702kqig0wwlvdwn2w/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmxabgppx02kkig0wzbvyy174/update?version=7.0.0&channel=stable | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T11:13:58.234Z | false | 18 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T11:13:58.234Z | — | 23 | pass | pass · Unchanged active state. |
| GET /api/v1/s/2_YJVB_5qp3I | 302 | — | — | — | 33 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 6 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 61 | pass | pass |
| DELETE /api/v1/me/devices/cmxabgppx02kkig0wzbvyy174 | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 443 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 425 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 446 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
