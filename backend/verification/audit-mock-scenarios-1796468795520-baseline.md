# Isolated mock backend endpoint audit (mock-scenarios-1796468795520-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 92 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 17 | pass | pass |
| GET /health/ready | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 441 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 321 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 1367 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 11 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 7 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:07:25.977Z | false | 19 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 373 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:07:36.944Z | false | 31 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:07:41.016Z | false | 131 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | false | 595 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:07:41.772Z | false | 39 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 13 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 10 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 16 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 6 | 2026-12-05T11:06:43.147Z | false | 21 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:06:43.147Z | false | 18 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 22 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 35 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 61 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 102 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 19 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 8 | pass | pass |
| GET /api/v1/news/stories | 200 | 3 | 2026-12-05T11:06:43.147Z | false | 44 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 20 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T11:07:42.372Z | false | 110 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 12 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 12 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 21 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 12 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 15 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 25 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 14 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 590 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 6 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:07:43.319Z | false | 23 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:07:43.351Z | false | 26 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:07:43.393Z | false | 41 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 29 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 50 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 92 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:06:43.147Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:07:45.748Z | — | 27 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:07:45.748Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:07:45.919Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmxab6ge70001igvgn8hyo9gd | 200 | — | 2026-12-05T11:07:45.919Z | — | 58 | pass | pass |
| DELETE /api/v1/me/alerts/cmxab6g9g02fsigkwjzk8ocwe | 204 | — | — | — | 69 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 43 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| PUT /api/v1/me/portfolio/cmxab6ilj02fuigkwnpxsmkjf | 200 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxab6ilj02fuigkwnpxsmkjf | 204 | — | — | — | 86 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 67 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 88 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 9 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 87 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 226 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:07:52.410Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:06:43.147Z | false | 19 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:07:53.613Z | — | 28 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:07:53.613Z | — | 8 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxab6mbx02fyigkwb4e4az4w | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 26 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 61 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 51 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 24 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:07:21.917Z | true | 70 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 33 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 19 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 10 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 10 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 10 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 13 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 15 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 12 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:07:17.331Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:06:43.147Z | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:06:43.000Z | false | 14 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:06:43.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 18 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:06:43.147Z | false | 62 | pass | pass |
| GET /api/v1/countries/EE | 200 | 2 | 2026-12-05T11:07:21.917Z | false | 69 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:06:43.147Z | false | 23 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | false | 13 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:07:17.821Z | false | 16 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T16:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 25 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796468400/0/0/0.png | 200 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:07:55.164Z | — | 31 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:07:55.164Z | false | 8 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:07:55.164Z | — | 92 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxab6niz02g8igkwem3y7zip | 200 | — | 2026-12-05T11:07:55.164Z | — | 21 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:07:56.420Z | false | 8 | pass | pass |
| POST /api/v1/me/notifications/cmxab6ohw0003igvg8xxs3chx/read | 200 | — | 2026-12-05T11:07:56.420Z | — | 99 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:07:56.420Z | false | 25 | pass | pass · Replay strictly after Last-Event-ID 9 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:07:58.186Z | — | 28 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxab6puy02gaigkwa7q4jy3r | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 26 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 103 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:07:59.388Z | — | 49 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 13 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:08:01.312Z | false | 155 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:08:01.882Z | false | 177 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/73a13261-68d6-41e7-bffd-cd88531c34eb | 200 | 0 | 2026-12-05T11:08:01.865Z | false | 9 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ae0fbb01-d2dc-4d7f-8052-8a1c0bf4653f | 200 | — | 2026-12-05T11:08:01.312Z | false | 7 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 35 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/73a13261-68d6-41e7-bffd-cd88531c34eb/switch | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 174 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxab6qsc02gbigkw2igc9vw7/home | 200 | — | 2026-12-05T11:08:01.865Z | false | 20 | pass | pass |
| POST /api/v1/devices/cmxab6qsc02gbigkw2igc9vw7/home/actions | 409 | — | — | — | 32 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxab6qsc02gbigkw2igc9vw7/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:08:07.245Z | false | 18 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxab6qsc02gbigkw2igc9vw7/home-commands/claim | 200 | — | — | false | 26 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxab6qsc02gbigkw2igc9vw7/home-commands/audit-missing/result | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/73a13261-68d6-41e7-bffd-cd88531c34eb | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:08:10.264Z | false | 31 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:08:10.264Z | false | 8 | pass | pass |
| GET /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1 | 200 | 0 | 2026-12-05T11:08:10.264Z | false | 13 | pass | pass |
| PATCH /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1 | 200 | — | 2026-12-05T11:08:10.264Z | false | 61 | pass | pass |
| GET /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/space | 200 | — | 2026-12-05T11:08:10.264Z | false | 9 | pass | pass |
| GET /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/invites | 202 | — | 2026-12-05T11:08:11.470Z | false | 106 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/invites/missing | 204 | — | — | — | 20 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/lists | 201 | — | 2026-12-05T11:08:14.501Z | false | 67 | pass | pass |
| PATCH /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/lists/cmxab72g502gfigkwsrp7lco5 | 200 | — | 2026-12-05T11:08:14.501Z | false | 52 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/lists/cmxab72g502gfigkwsrp7lco5/items | 201 | — | 2026-12-05T11:08:15.703Z | false | 55 | pass | pass |
| PATCH /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/lists/cmxab72g502gfigkwsrp7lco5/items/cmxab73di02ghigkwdqnval89 | 200 | — | 2026-12-05T11:08:15.703Z | false | 55 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/notes | 201 | — | 2026-12-05T11:08:16.912Z | false | 51 | pass | pass |
| PATCH /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/notes/cmxab74b402gjigkwifdah4d8 | 200 | — | 2026-12-05T11:08:16.912Z | false | 128 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/reminders | 201 | — | 2026-12-05T11:08:18.119Z | false | 56 | pass | pass |
| PATCH /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/reminders/cmxab758n02gligkwhooxmru3 | 200 | — | 2026-12-05T11:08:18.119Z | false | 56 | pass | pass |
| POST /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 36 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:08:19.944Z | — | 30 | pass | pass |
| PUT /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/devices/cmxab76nc02gmigkwzsiqrcob | 200 | — | 2026-12-05T11:08:10.264Z | false | 58 | pass | pass |
| GET /api/v1/devices/cmxab76nc02gmigkwzsiqrcob/household | 200 | — | 2026-12-05T11:08:18.119Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxab76nc02gmigkwzsiqrcob/agenda | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmxab76nc02gmigkwzsiqrcob/household/actions | 200 | — | — | false | 75 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/devices/cmxab76nc02gmigkwzsiqrcob | 204 | — | — | — | 63 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:08:23.583Z | false | 68 | pass | pass |
| DELETE /api/v1/me/parcels/61b5b339-67e7-4026-bcc7-4043215d0d86 | 204 | — | — | — | 47 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:08:24.802Z | false | 114 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 138 | pass | pass |
| PATCH /api/v1/me/calendars/connections/6bcd7708-d775-402b-8bcf-63de1a23e965 | 200 | — | 2026-12-05T11:08:24.802Z | false | 53 | pass | pass |
| POST /api/v1/me/calendars/connections/6bcd7708-d775-402b-8bcf-63de1a23e965/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 21 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 9 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 22 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/6bcd7708-d775-402b-8bcf-63de1a23e965 | 204 | — | — | — | 56 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/lists/cmxab72g502gfigkwsrp7lco5/items/cmxab73di02ghigkwdqnval89 | 204 | — | — | — | 53 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/lists/cmxab72g502gfigkwsrp7lco5 | 204 | — | — | — | 69 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/notes/cmxab74b402gjigkwifdah4d8 | 204 | — | — | — | 78 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1/reminders/cmxab758n02gligkwhooxmru3 | 204 | — | — | — | 91 | pass | pass |
| DELETE /api/v1/households/cmxab6z6g02gdigkwmlv2zgv1 | 204 | — | — | — | 95 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 58 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 70 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 68 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 48 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 34 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 5 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 27 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 26 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 60 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 58 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 77 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 72 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 6 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 49 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:08:35.661Z | false | 68 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/fedef370-f9e3-4a76-9cf5-add4a892a6a9 | 204 | — | — | — | 47 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:08:37.475Z | false | 31 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:08:37.475Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmxab7k6b02h2igkwcplgl5m6/label | 200 | — | — | false | 49 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:07:21.584Z | false | 53 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxab69sg02fligkw2zgv0nlc | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-8e85b2d2f1e35f351493 | 200 | 1 | 2026-12-05T11:08:32.677Z | false | 48 | pass | pass |
| PATCH /api/v1/admin/users/cmxab7gh00004igvgx8w5qoqy | 200 | — | 2026-12-05T11:08:32.677Z | false | 35 | pass | pass |
| PATCH /api/v1/admin/users/cmxab7gh00004igvgx8w5qoqy | 200 | — | 2026-12-05T11:08:32.677Z | false | 38 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 53 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:07:19.027Z | false | 81 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:07:18.939Z | false | 29 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 22 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 44 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:08:40.519Z | false | 37 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:08:40.544Z | false | 36 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxab69sg02fligkw2zgv0nlc | 200 | 24 | 2026-12-05T11:08:40.652Z | false | 101 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 28 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:08:41.116Z | — | 35 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:07:21.760Z | false | 26 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:08:42.967Z | false | 42 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxab7oev02i5igkwrzzp8hfa | 200 | — | 2026-12-05T11:08:42.967Z | false | 34 | pass | pass |
| GET /api/v1/admin/experiments/cmxab7oev02i5igkwrzzp8hfa/results | 200 | 0 | 2026-12-05T11:08:42.967Z | false | 54 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 42 | pass | pass |
| POST /api/v1/me/experiments/cmxab7oev02i5igkwrzzp8hfa/events | 202 | — | — | false | 19 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/experiments | 200 | 0 | — | false | 26 | pass | pass |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/experiments/cmxab7oev02i5igkwrzzp8hfa/events | 202 | — | — | false | 160 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 22 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:08:44.937Z | false | 52 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/releases?version=0.0.0-audit.probed8b16a640403e4af | 200 | 0 | — | false | 53 | pass | pass |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/releases/cmxab7q9v02icigkwt5ex4ab6/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/translations | 200 | 0 | — | false | 48 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 19 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 11 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/narration | 200 | — | — | false | 68 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 5 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 6 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/coverage | 404 | — | — | — | 55 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 7 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 5 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/story-summary | 404 | — | — | — | 45 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 29 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 59 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 79 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T11:08:49.614Z | false | 42 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/analytics-settings | 200 | — | — | false | 479 | pass | pass |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/analytics/events | 202 | — | — | false | 86 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/feedback | 201 | — | 2026-12-05T11:08:50.811Z | false | 27 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/heartbeat | 200 | 0 | — | — | 31 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxab69sg02fligkw2zgv0nlc&paired=true&online=true | 200 | 1 | 2026-12-05T11:08:51.407Z | false | 35 | pass | pass |
| GET /api/v1/admin/devices/cmxab7mzf02i0igkwurpvbjvi | 200 | — | 2026-12-05T11:08:51.407Z | false | 51 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T11:08:52.028Z | false | 48 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxab7vek02izigkw4tvsoo63 | 200 | — | 2026-12-05T11:08:52.028Z | false | 47 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxab7mzf02i0igkwurpvbjvi | 200 | 1 | 2026-12-05T11:08:52.028Z | false | 54 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxab7vek02izigkw4tvsoo63 | 204 | — | — | — | 50 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T11:08:53.844Z | false | 50 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T11:08:53.844Z | false | 93 | pass | pass |
| GET /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/broadcasts | 200 | 1 | 2026-12-05T11:08:53.844Z | false | 33 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxab7wt002j9igkwmsk7rfdk | 204 | — | — | — | 95 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxab7ghw0005igvg1cw09xid | 200 | — | 2026-12-05T11:08:55.060Z | false | 52 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T11:08:55.060Z | false | 219 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxab7ghw0005igvg1cw09xid | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T11:08:50.811Z | false | 125 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxab7gii0007igvgalcswprg | 200 | — | 2026-12-05T11:08:32.730Z | false | 37 | pass | pass |
| GET /api/v1/me/devices/cmxab7mzf02i0igkwurpvbjvi/log-consents | 200 | 0 | — | false | 30 | pass | pass |
| POST /api/v1/me/devices/cmxab7mzf02i0igkwurpvbjvi/log-consents | 201 | — | 2026-12-05T11:08:56.867Z | false | 78 | pass | pass |
| POST /api/v1/admin/devices/cmxab7mzf02i0igkwurpvbjvi/log-requests | 202 | — | 2026-12-05T11:08:57.487Z | false | 37 | pass | pass |
| GET /api/v1/admin/devices/cmxab7mzf02i0igkwurpvbjvi/log-requests | 200 | 1 | 2026-12-05T11:08:57.487Z | false | 46 | pass | pass |
| GET /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/log-requests | 200 | 1 | 2026-12-05T11:08:57.487Z | false | 34 | pass | pass |
| POST /api/v1/devices/cmxab7mzf02i0igkwurpvbjvi/log-requests/cmxab7zm702jtigkwqss4kbnx/result | 200 | — | — | false | 27 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxab7mzf02i0igkwurpvbjvi/log-requests/cmxab7zm702jtigkwqss4kbnx | 200 | 1 | 2026-12-05T11:08:57.487Z | false | 19 | pass | pass |
| DELETE /api/v1/me/devices/cmxab7mzf02i0igkwurpvbjvi/log-consents/cmxab7z4y02jpigkwvmr5lr1u | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 25 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T11:09:00.488Z | false | 154 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T11:09:00.488Z | false | 83 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 90 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 183 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 39 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 43 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 42 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 305 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 4 | 2026-12-05T11:07:21.917Z | false | 38 | pass | pass |
| GET /api/v1/events/cmxab5rhx005uigkwdccv9qzr/briefing?language=et | 200 | 4 | — | false | 60 | pass | pass |
| GET /api/v1/events/cmxab5rhx005uigkwdccv9qzr/briefing?language=en | 200 | 4 | — | false | 30 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T16:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 192 | 2026-12-04T16:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T16:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T16:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T16:00:00.000Z | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 209 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 58 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 16 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 4 | — | false | 36 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T10:46:43.147Z | false | 29 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 93 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T11:07:14.136Z | false | 31 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:07:14.147Z | false | 39 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 32 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 17 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 76 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 147 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 143 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 72 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 70 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 147 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 85 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 34 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 46 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 157 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 13 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 73 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 29 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 27 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:09:12.929Z | — | 102 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T11:09:14.758Z | false | 37 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T11:09:14.777Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/c798bf4c-19c0-4d00-8733-d279a5383a62 | 200 | — | 2026-12-05T11:09:15.348Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/c798bf4c-19c0-4d00-8733-d279a5383a62/url | 200 | — | 2026-12-05T11:09:15.348Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=c798bf4c-19c0-4d00-8733-d279a5383a62&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=c798bf4c-19c0-4d00-8733-d279a5383a62&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T11:09:15.348Z | false | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/c798bf4c-19c0-4d00-8733-d279a5383a62/url | 200 | — | 2026-12-05T11:09:15.348Z | false | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=c798bf4c-19c0-4d00-8733-d279a5383a62&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/images | 200 | 1 | 2026-12-05T11:09:16.593Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/images/c798bf4c-19c0-4d00-8733-d279a5383a62/url | 200 | — | 2026-12-05T11:09:15.348Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/c798bf4c-19c0-4d00-8733-d279a5383a62 | 204 | — | — | — | 21 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:09:18.361Z | false | 22 | pass | pass |
| GET /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/status | 200 | — | 2026-12-05T11:09:12.929Z | — | 10 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T11:09:12.929Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmxab8bj402kgigkwe7ou99k0 | 200 | — | 2026-12-05T11:09:12.929Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/display-settings | 200 | 11 | — | — | 52 | pass | pass |
| GET /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/feed | 200 | 87 | 2026-12-05T11:09:19.627Z | false | 957 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/events | 202 | — | — | — | 65 | pass | pass |
| POST /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/heartbeat | 200 | 0 | — | — | 23 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T11:09:21.188Z | false | 21 | pass | pass |
| POST /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/actions | 201 | — | 2026-12-05T11:09:21.792Z | — | 41 | pass | pass |
| GET /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/actions | 200 | 1 | 2026-12-05T11:09:21.792Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/actions/cmxab8idb02kmigkwn9b6fdd4/ack | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/devices/cmxab8bj402kgigkwe7ou99k0/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T11:07:17.308Z | false | 24 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 24 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T11:07:17.308Z | — | 32 | pass | pass · Unchanged active state. |
| GET /api/v1/s/FG0URGGNdVS9 | 302 | — | — | — | 39 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 48 | pass | pass |
| DELETE /api/v1/me/devices/cmxab8bj402kgigkwe7ou99k0 | 204 | — | — | — | 37 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 336 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 321 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 329 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
