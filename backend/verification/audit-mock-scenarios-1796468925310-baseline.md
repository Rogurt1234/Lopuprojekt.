# Isolated mock backend endpoint audit (mock-scenarios-1796468925310-baseline)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 74 | pass | pass · Explicit isolated mock contract audit. |
| GET /api/v1/health | 200 | 12 | — | — | 13 | pass | pass |
| GET /health/ready | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 462 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | false | 2081 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 7 | pass | pass · The temporary authenticated audit account has no private seeded demo snapshot; only explicit demo accounts can read theirs. |
| POST /api/v1/auth/login | 200 | — | — | — | 316 | pass | pass |
| GET /api/v1/demo/catalog | 200 | 9 | 2026-12-05T11:09:30.817Z | false | 16 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 345 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T11:09:40.848Z | false | 27 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T11:09:44.594Z | false | 110 | pass | pass |
| GET /api/v1/screen?layout=desktop | 200 | — | — | false | 442 | pass | pass |
| GET /api/v1/screen?layout=portrait | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/screen?layout=landscape | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/screen?layout=mobile | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T11:09:45.169Z | false | 30 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 8 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 10 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 9 | 2026-12-05T11:08:53.603Z | false | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T11:08:53.603Z | false | 17 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 31 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-06T21:45:00.000Z | false | 24 | pass | pass |
| GET /api/v1/electricity/now-summary | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/month | 200 | — | — | false | 48 | pass | pass |
| GET /api/v1/electricity/plan?hours=3&kwh=2&days=7 | 200 | — | 2026-12-11 | false | 85 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 26 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 7 | 2026-12-05T11:08:53.603Z | false | 36 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 10 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 3 | 2026-12-05T11:09:45.642Z | false | 69 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 30 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 1 | — | false | 11 | pass | pass |
| GET /api/v1/transport/departures?stopIds=1627 | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/transport/stops/nearby?lat=59.437&lon=24.7536&radius=1000 | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/transport/vehicles | 200 | — | 2026-12-05T06:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 260 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/ferries | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/transport/roads | 410 | — | — | — | 4 | pass | pass |
| GET /api/v1/signals/predictions | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/markets/compare | 410 | — | — | — | 3 | pass | pass |
| GET /api/v1/transport/lines/tal%3Abus%3A18/shape | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:09:46.153Z | false | 22 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 2 | 2026-12-05T11:09:46.182Z | false | 22 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T11:09:46.242Z | false | 60 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 26 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 44 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T11:08:53.603Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/fixture-v3-kyiv-err-en | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T11:09:48.568Z | — | 20 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T11:09:48.568Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T11:09:48.715Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmxab93560001igsooordrhrr | 200 | — | 2026-12-05T11:09:48.715Z | — | 35 | pass | pass |
| DELETE /api/v1/me/alerts/cmxab931302fwign4kj6qqqoq | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 19 | pass | pass |
| PUT /api/v1/me/portfolio/cmxab95d702fyign4gi8xm7n4 | 200 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxab95d702fyign4gi8xm7n4 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 61 | pass | pass |
| PUT /api/v1/me/stops/1627 | 200 | — | — | false | 63 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 50 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 175 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T11:09:55.244Z | — | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T11:05:53.603Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T11:09:56.453Z | — | 39 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T11:09:56.453Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxab994502g2ign42c0x7rqq | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 36 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 65 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 1 | — | false | 62 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 44 | pass | pass |
| GET /metrics | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 30 | 2026-12-05T11:09:27.675Z | true | 76 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 30 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 22 | pass | pass |
| GET /api/v1/layers/natural | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 13 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 13 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 41 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 19 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 15 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 13 | pass | pass |
| GET /api/v1/layers/ships | 200 | 3 | 2026-12-05T11:09:23.857Z | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 1 | 2026-12-05T10:08:53.603Z | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T11:08:53.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T11:08:53.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-05T11:08:53.603Z | false | 212 | pass | pass |
| GET /api/v1/countries/EE | 200 | 4 | 2026-12-05T11:09:27.675Z | false | 187 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T11:08:53.603Z | false | 21 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | false | 13 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 6 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T13:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T13:09:24.264Z | false | 23 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 9 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T16:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/signals/euribor | 200 | 3 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/markets/heatmap?index=sp500 | 200 | 11 | 2026-12-05T08:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/markets/heatmap?index=eurostoxx50 | 200 | 10 | 2026-12-05T08:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/heatmap?index=omxt | 200 | 5 | 2026-12-05T08:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T11:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T11:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796468400/0/0/0.png | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:09:58.359Z | — | 238 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T11:09:58.359Z | false | 116 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T11:09:58.359Z | — | 43 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxab9al202gcign4psf4gnj7 | 200 | — | 2026-12-05T11:09:58.359Z | — | 39 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T11:09:59.663Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmxab9blb0003igsowmyr6u17/read | 200 | — | 2026-12-05T11:09:59.663Z | — | 102 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:09:59.663Z | false | 50 | pass | pass · Replay strictly after Last-Event-ID 9 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 32 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T11:10:01.380Z | — | 31 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxab9cwz02geign4za9r8f8a | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 36 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 32 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:10:02.590Z | — | 61 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T11:10:04.470Z | false | 110 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T11:10:05.067Z | false | 107 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/9b96ed10-40c1-434e-81ac-960eec60c347 | 200 | 0 | 2026-12-05T11:10:05.043Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/2171a14d-ffe5-42ce-a0ff-5be7d55ee577 | 200 | — | 2026-12-05T11:10:04.470Z | false | 7 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 47 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/9b96ed10-40c1-434e-81ac-960eec60c347/switch | 409 | — | — | — | 52 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 36 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxab9dul02gfign4ng517h0s/home | 200 | — | 2026-12-05T11:10:05.043Z | false | 21 | pass | pass |
| POST /api/v1/devices/cmxab9dul02gfign4ng517h0s/home/actions | 409 | — | — | — | 40 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxab9dul02gfign4ng517h0s/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T11:10:10.482Z | false | 30 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxab9dul02gfign4ng517h0s/home-commands/claim | 200 | — | — | false | 28 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxab9dul02gfign4ng517h0s/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/9b96ed10-40c1-434e-81ac-960eec60c347 | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 28 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T11:10:13.521Z | false | 30 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T11:10:13.521Z | false | 8 | pass | pass |
| GET /api/v1/households/cmxab9ma902ghign4udwx494g | 200 | 0 | 2026-12-05T11:10:13.521Z | false | 10 | pass | pass |
| PATCH /api/v1/households/cmxab9ma902ghign4udwx494g | 200 | — | 2026-12-05T11:10:13.521Z | false | 91 | pass | pass |
| GET /api/v1/households/cmxab9ma902ghign4udwx494g/space | 200 | — | 2026-12-05T11:10:13.521Z | false | 10 | pass | pass |
| GET /api/v1/households/cmxab9ma902ghign4udwx494g/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/invites | 202 | — | 2026-12-05T11:10:14.736Z | false | 27 | pass | pass · Mock-only queued invitation; no external email delivery. |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/invites/missing | 204 | — | — | — | 23 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/members/missing | 404 | — | — | — | 14 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/lists | 201 | — | 2026-12-05T11:10:17.757Z | false | 94 | pass | pass |
| PATCH /api/v1/households/cmxab9ma902ghign4udwx494g/lists/cmxab9pjx02gjign49gl2mjv6 | 200 | — | 2026-12-05T11:10:17.757Z | false | 81 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/lists/cmxab9pjx02gjign49gl2mjv6/items | 201 | — | 2026-12-05T11:10:18.972Z | false | 93 | pass | pass |
| PATCH /api/v1/households/cmxab9ma902ghign4udwx494g/lists/cmxab9pjx02gjign49gl2mjv6/items/cmxab9qho02glign4esbtdrac | 200 | — | 2026-12-05T11:10:18.972Z | false | 89 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/notes | 201 | — | 2026-12-05T11:10:20.180Z | false | 83 | pass | pass |
| PATCH /api/v1/households/cmxab9ma902ghign4udwx494g/notes/cmxab9rf702gnign45zp9k7oj | 200 | — | 2026-12-05T11:10:20.180Z | false | 83 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/reminders | 201 | — | 2026-12-05T11:10:21.394Z | false | 72 | pass | pass |
| PATCH /api/v1/households/cmxab9ma902ghign4udwx494g/reminders/cmxab9scy02gpign4czdwzxtp | 200 | — | 2026-12-05T11:10:21.394Z | false | 64 | pass | pass |
| POST /api/v1/households/cmxab9ma902ghign4udwx494g/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:10:23.207Z | — | 31 | pass | pass |
| PUT /api/v1/households/cmxab9ma902ghign4udwx494g/devices/cmxab9tra02gqign4voxoiriq | 200 | — | 2026-12-05T11:10:13.521Z | false | 87 | pass | pass |
| GET /api/v1/devices/cmxab9tra02gqign4voxoiriq/household | 200 | — | 2026-12-05T11:10:21.394Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxab9tra02gqign4voxoiriq/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmxab9tra02gqign4voxoiriq/household/actions | 200 | — | — | false | 84 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/devices/cmxab9tra02gqign4voxoiriq | 204 | — | — | — | 78 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T11:10:26.844Z | false | 70 | pass | pass |
| DELETE /api/v1/me/parcels/c6e4808b-7d78-4551-b1e1-2e9638151a61 | 204 | — | — | — | 50 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T11:10:28.052Z | false | 127 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 1 | 2026-12-25T14:00:00.000Z | false | 84 | pass | pass |
| PATCH /api/v1/me/calendars/connections/e251f7da-11d4-47fc-ba12-d0b7b4316d2a | 200 | — | 2026-12-05T11:10:28.052Z | false | 58 | pass | pass |
| POST /api/v1/me/calendars/connections/e251f7da-11d4-47fc-ba12-d0b7b4316d2a/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 200 | — | — | false | 39 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 200 | — | — | false | 16 | pass | pass · Authorization URL only; no provider consent or live account access is claimed. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/e251f7da-11d4-47fc-ba12-d0b7b4316d2a | 204 | — | — | — | 44 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/lists/cmxab9pjx02gjign49gl2mjv6/items/cmxab9qho02glign4esbtdrac | 204 | — | — | — | 58 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/lists/cmxab9pjx02gjign49gl2mjv6 | 204 | — | — | — | 64 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/notes/cmxab9rf702gnign45zp9k7oj | 204 | — | — | — | 74 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g/reminders/cmxab9scy02gpign4czdwzxtp | 204 | — | — | — | 69 | pass | pass |
| DELETE /api/v1/households/cmxab9ma902ghign4udwx494g | 204 | — | — | — | 56 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 71 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 68 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12 | false | 100 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 41 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 16 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 20 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 24 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 30 | 2026-12-05 | false | 48 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 51 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 56 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 53 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 7 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 40 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 2 | 2026-12-05T11:10:38.937Z | false | 65 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/26e79a14-346f-4151-b664-8d051a0c27a4 | 204 | — | — | — | 35 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T11:10:40.749Z | false | 33 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T11:10:40.749Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmxaba7al02h6ign4nq5g92kb/label | 200 | — | — | false | 38 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 1 | 2026-12-05T11:09:27.397Z | false | 46 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxab8wmc02fpign4splsvl04 | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-1aa30fe6bee092678b38 | 200 | 1 | 2026-12-05T11:10:35.935Z | false | 49 | pass | pass |
| PATCH /api/v1/admin/users/cmxaba3ku0004igsoxnto2w6k | 200 | — | 2026-12-05T11:10:35.935Z | false | 44 | pass | pass |
| PATCH /api/v1/admin/users/cmxaba3ku0004igsoxnto2w6k | 200 | — | 2026-12-05T11:10:35.935Z | false | 34 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 66 | — | false | 52 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 70 | 2026-12-05T07:09:25.040Z | false | 94 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 1 | 2026-12-05T11:09:25.019Z | false | 45 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 20 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 45 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T11:10:43.787Z | false | 35 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 2 | 2026-12-05T11:10:43.811Z | false | 190 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxab8wmc02fpign4splsvl04 | 200 | 24 | 2026-12-05T11:10:44.032Z | false | 66 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 43 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 30 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:10:44.378Z | — | 41 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 1 | 2026-12-05T11:09:27.491Z | false | 29 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T11:10:46.214Z | false | 40 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxababie02i9ign40vcar6fs | 200 | — | 2026-12-05T11:10:46.214Z | false | 48 | pass | pass |
| GET /api/v1/admin/experiments/cmxababie02i9ign40vcar6fs/results | 200 | 0 | 2026-12-05T11:10:46.214Z | false | 80 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 60 | pass | pass |
| POST /api/v1/me/experiments/cmxababie02i9ign40vcar6fs/events | 202 | — | — | false | 19 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/experiments | 200 | 0 | — | false | 29 | pass | pass |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/experiments/cmxababie02i9ign40vcar6fs/events | 202 | — | — | false | 34 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 1 | 2026-12-03T08:00:00.000Z | false | 32 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T11:10:48.074Z | false | 56 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/releases?version=0.0.0-audit.probe0f3557b0f1c1960b | 200 | 0 | — | false | 51 | pass | pass |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/releases/cmxabaddu02igign4ofg5r79k/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/audit-missing-translation-article/translation?language=et | 404 | — | — | — | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 0 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/translations | 200 | 0 | — | false | 45 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/fixture-narration-event/briefing/audio?lang=et | 200 | — | — | false | 19 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 10 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/narration | 200 | — | — | false | 51 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 404 | — | — | — | 5 | pass | pass · An unknown fixture audio id must return NARRATION_NOT_FOUND. |
| GET /api/v1/news/stories/audit-missing-coverage-story/coverage | 404 | — | — | — | 5 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/coverage | 404 | — | — | — | 43 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 8 | pass | pass |
| GET /api/v1/news/stories/audit-missing-summary-story/summary | 404 | — | — | — | 6 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/story-summary | 404 | — | — | — | 37 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | — | false | 24 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 41 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 1 | 2026-12-04T10:00:00.000Z | false | 73 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T11:10:52.873Z | false | 41 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/analytics-settings | 200 | — | — | false | 391 | pass | pass |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/analytics/events | 202 | — | — | false | 21 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/feedback | 201 | — | 2026-12-05T11:10:54.069Z | false | 21 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxab8wmc02fpign4splsvl04&paired=true&online=true | 200 | 1 | 2026-12-05T11:10:54.672Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices/cmxabaa3e02i4ign4y1fjgndf | 200 | — | 2026-12-05T11:10:54.672Z | false | 43 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T11:10:55.290Z | false | 35 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxabaiih02j3ign4ol4bgp2c | 200 | — | 2026-12-05T11:10:55.290Z | false | 39 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxabaa3e02i4ign4y1fjgndf | 200 | 1 | 2026-12-05T11:10:55.290Z | false | 41 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxabaiih02j3ign4ol4bgp2c | 204 | — | — | — | 37 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T11:10:57.099Z | false | 37 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 2 | 2026-12-05T11:10:57.099Z | false | 87 | pass | pass |
| GET /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/broadcasts | 200 | 1 | 2026-12-05T11:10:57.099Z | false | 25 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxabajwq02jdign45ult04aj | 204 | — | — | — | 28 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxaba3l60005igso4ydpx7ju | 200 | — | 2026-12-05T11:10:58.310Z | false | 36 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 2 | 2026-12-05T11:10:58.310Z | false | 54 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxaba3l60005igso4ydpx7ju | 204 | — | — | — | 53 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 6 | 2026-12-05T11:10:54.069Z | false | 55 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxaba3ll0007igso5ear01fj | 200 | — | 2026-12-05T11:10:35.961Z | false | 38 | pass | pass |
| GET /api/v1/me/devices/cmxabaa3e02i4ign4y1fjgndf/log-consents | 200 | 0 | — | false | 29 | pass | pass |
| POST /api/v1/me/devices/cmxabaa3e02i4ign4y1fjgndf/log-consents | 201 | — | 2026-12-05T11:11:00.133Z | false | 32 | pass | pass |
| POST /api/v1/admin/devices/cmxabaa3e02i4ign4y1fjgndf/log-requests | 202 | — | 2026-12-05T11:11:00.759Z | false | 43 | pass | pass |
| GET /api/v1/admin/devices/cmxabaa3e02i4ign4y1fjgndf/log-requests | 200 | 1 | 2026-12-05T11:11:00.759Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/log-requests | 200 | 1 | 2026-12-05T11:11:00.759Z | false | 22 | pass | pass |
| POST /api/v1/devices/cmxabaa3e02i4ign4y1fjgndf/log-requests/cmxabamqe02jxign4ydayjdgr/result | 200 | — | — | false | 21 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxabaa3e02i4ign4y1fjgndf/log-requests/cmxabamqe02jxign4ydayjdgr | 200 | 1 | 2026-12-05T11:11:00.759Z | false | 17 | pass | pass |
| DELETE /api/v1/me/devices/cmxabaa3e02i4ign4y1fjgndf/log-consents/cmxabam9002jtign475ph36k0 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 2 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 15 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T11:11:03.785Z | false | 79 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 1 | 2026-12-05T11:11:03.785Z | false | 70 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 18 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 34 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 28 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 36 | — | false | 38 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T06:00:00.000Z | false | 291 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 7 | 2026-12-05T11:09:27.675Z | false | 29 | pass | pass |
| GET /api/v1/events/cmxab8hdu005tign4eica9u7w/briefing?language=et | 200 | 5 | — | false | 32 | pass | pass |
| GET /api/v1/events/cmxab8hdu005tign4eica9u7w/briefing?language=en | 200 | 5 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 96 | 2026-12-04T16:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 192 | 2026-12-04T16:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 24 | 2026-12-04T16:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 132 | 2026-12-04T16:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 263 | 2026-12-04T16:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1310 | 2026-12-04T16:00:00.000Z | false | 24 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 2 | — | false | 102 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 2 | — | false | 47 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 2 | — | false | 26 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 4 | — | false | 53 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-12-05T10:48:53.603Z | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 93 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-05T11:09:20.844Z | false | 65 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T11:09:20.848Z | false | 41 | pass | pass · Replay strictly after Last-Event-ID 1 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | false | 35 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 17 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 18 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 12 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 59 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 65 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 67 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 72 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 61 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11 | false | 24 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 176 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 21 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 24 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T11:11:15.891Z | — | 30 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T11:11:17.722Z | false | 42 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T11:11:17.748Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/30330c9f-78cc-4ed4-af26-ed8945ae7da6 | 200 | — | 2026-12-05T11:11:18.319Z | false | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/30330c9f-78cc-4ed4-af26-ed8945ae7da6/url | 200 | — | 2026-12-05T11:11:18.319Z | false | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=30330c9f-78cc-4ed4-af26-ed8945ae7da6&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=30330c9f-78cc-4ed4-af26-ed8945ae7da6&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T11:11:18.319Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/30330c9f-78cc-4ed4-af26-ed8945ae7da6/url | 200 | — | 2026-12-05T11:11:18.319Z | false | 25 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=30330c9f-78cc-4ed4-af26-ed8945ae7da6&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxabayer02kkign404ky5cq9/images | 200 | 1 | 2026-12-05T11:11:19.578Z | false | 11 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxabayer02kkign404ky5cq9/images/30330c9f-78cc-4ed4-af26-ed8945ae7da6/url | 200 | — | 2026-12-05T11:11:18.319Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/30330c9f-78cc-4ed4-af26-ed8945ae7da6 | 204 | — | — | — | 22 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T11:11:21.363Z | false | 29 | pass | pass |
| GET /api/v1/devices/cmxabayer02kkign404ky5cq9/status | 200 | — | 2026-12-05T11:11:15.891Z | — | 12 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T11:11:15.891Z | false | 8 | pass | pass |
| PATCH /api/v1/me/devices/cmxabayer02kkign404ky5cq9 | 200 | — | 2026-12-05T11:11:15.891Z | — | 36 | pass | pass |
| GET /api/v1/devices/cmxabayer02kkign404ky5cq9/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| PUT /api/v1/devices/cmxabayer02kkign404ky5cq9/display-settings | 200 | 11 | — | — | 70 | pass | pass |
| GET /api/v1/devices/cmxabayer02kkign404ky5cq9/feed | 200 | 86 | 2026-12-05T11:11:22.665Z | false | 1097 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxabayer02kkign404ky5cq9/events | 202 | — | — | — | 77 | pass | pass |
| POST /api/v1/devices/cmxabayer02kkign404ky5cq9/heartbeat | 200 | 0 | — | — | 30 | pass | pass |
| GET /api/v1/admin/devices | 200 | 9 | 2026-12-05T11:11:24.363Z | false | 37 | pass | pass |
| POST /api/v1/devices/cmxabayer02kkign404ky5cq9/actions | 201 | — | 2026-12-05T11:11:24.960Z | — | 40 | pass | pass |
| GET /api/v1/devices/cmxabayer02kkign404ky5cq9/actions | 200 | 1 | 2026-12-05T11:11:24.960Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxabayer02kkign404ky5cq9/actions/cmxabb5en02kqign41posmplb/ack | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmxabayer02kkign404ky5cq9/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 1 | 2026-12-05T11:09:23.829Z | false | 27 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 26 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/fixture-device-release | 200 | — | 2026-12-05T11:09:23.829Z | — | 45 | pass | pass · Unchanged active state. |
| GET /api/v1/s/Y-UCNIUx24j3 | 302 | — | — | — | 64 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T17:00:00.000Z | false | 40 | pass | pass |
| DELETE /api/v1/me/devices/cmxabayer02kkign404ky5cq9 | 204 | — | — | — | 55 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 342 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 324 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 341 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |

Passed 437/437. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
