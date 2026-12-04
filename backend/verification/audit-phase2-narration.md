# Real backend endpoint audit (phase2-narration)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 39 | — | — | 89 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 39 | — | — | 73 | pass | pass |
| GET /health/ready | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 2262 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T04:08:00.000Z | false | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T04:26:33.000Z | false | 22 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T04:22:31.000Z | false | 770 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 187 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 295 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 127 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 372 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 215 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 171 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 115 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 350 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 286 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T04:26:33.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8hgpqx002ligr0p0vtk5ir | 204 | — | — | — | 548 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T04:33:00.834Z | — | 22 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T04:33:00.834Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T04:33:00.935Z | false | 31 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8hmy9z0001ig90154h2vch | 200 | — | 2026-12-04T04:33:00.935Z | — | 33 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8hmy76001jig6gyqeo26z8 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8hn0j9001lig6gk9y5nhhz | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8hn0j9001lig6gk9y5nhhz | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 916 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T04:33:07.206Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T04:21:32.000Z | false | 20 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T04:33:08.410Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T04:33:08.410Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8hn41m001pig6gb0td6et7 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T04:33:05.028Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T04:33:05.028Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 30 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T04:26:33.000Z | false | 78 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-03T19:25:14.899Z | false | 715 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 42 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2523 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 16 | 2026-12-03T22:45:20.000Z | false | 881 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 69 | 2026-12-04T00:00:00.000Z | false | 67 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 176 | 2026-12-04T03:49:06.000Z | false | 153 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T03:55:00.000Z | false | 115 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T03:45:00.000Z | false | 73 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 96 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T04:30:00.000Z | true | 311 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T04:30:00.000Z | true | 299 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-04T04:23:00.000Z | false | 104 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | true | 2422 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 493 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T04:20:00.000Z | false | 229 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T04:30:00.000Z | false | 204 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T06:30:00.000Z | false | 192 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 201 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T04:23:17.000Z | false | 195 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 2260 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T04:00:00.000Z | true | 25 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T02:21:36.000Z | false | 1833 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T04:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796358600/0/0/0.png | 200 | — | — | — | 176 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T04:33:22.974Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T04:33:22.974Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T04:33:22.974Z | — | 17 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8hnfa50021ig6g6iy59gl0 | 200 | — | 2026-12-04T04:33:22.974Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T04:33:24.235Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8hng960003ig90vz81gru4/read | 200 | — | 2026-12-04T04:33:24.235Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T04:33:24.235Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 6082 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T04:33:25.987Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8hnhlu0023ig6g9pikmxhs | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:33:27.202Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T04:33:29.040Z | false | 49 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T04:33:29.637Z | false | 38 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d2462226-6400-4c53-951d-d87d52794036 | 200 | 0 | 2026-12-04T04:33:29.628Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/62de9b5d-6f23-46ee-858c-78d7d46188f9 | 200 | — | 2026-12-04T04:33:29.040Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d2462226-6400-4c53-951d-d87d52794036/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8hnijl0024ig6g8vzex8ez/home | 200 | — | 2026-12-04T04:33:29.628Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8hnijl0024ig6g8vzex8ez/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8hnijl0024ig6g8vzex8ez/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T04:33:35.053Z | false | 36 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8hnijl0024ig6g8vzex8ez/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8hnijl0024ig6g8vzex8ez/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d2462226-6400-4c53-951d-d87d52794036 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T04:33:38.073Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T04:33:38.073Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma | 200 | 0 | 2026-12-04T04:33:38.073Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma | 200 | — | 2026-12-04T04:33:38.073Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/space | 200 | — | 2026-12-04T04:33:38.073Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/invites/missing | 204 | — | — | — | 18 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/lists | 201 | — | 2026-12-04T04:33:42.290Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/lists/cmx8hnu6q0028ig6g8gwqohhs | 200 | — | 2026-12-04T04:33:42.290Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/lists/cmx8hnu6q0028ig6g8gwqohhs/items | 201 | — | 2026-12-04T04:33:43.498Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/lists/cmx8hnu6q0028ig6g8gwqohhs/items/cmx8hnv4a002aig6g6mp7phj3 | 200 | — | 2026-12-04T04:33:43.498Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/notes | 201 | — | 2026-12-04T04:33:44.712Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/notes/cmx8hnw20002cig6g0h57wduk | 200 | — | 2026-12-04T04:33:44.712Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/reminders | 201 | — | 2026-12-04T04:33:45.930Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/reminders/cmx8hnwzu002eig6g64nkuzeg | 200 | — | 2026-12-04T04:33:45.930Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:33:47.732Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/devices/cmx8hnydw002fig6gduvqfpgj | 200 | — | 2026-12-04T04:33:38.073Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx8hnydw002fig6gduvqfpgj/household | 200 | — | 2026-12-04T04:33:45.930Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8hnydw002fig6gduvqfpgj/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8hnydw002fig6gduvqfpgj/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/devices/cmx8hnydw002fig6gduvqfpgj | 204 | — | — | — | 39 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T04:33:51.385Z | false | 49 | pass | pass |
| DELETE /api/v1/me/parcels/6eebaa3d-62ea-4f56-ba46-199610ceba3f | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T04:33:53.641Z | false | 1270 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 160 | pass | pass |
| PATCH /api/v1/me/calendars/connections/89ad8177-cc82-4054-a037-7afbc467c49f | 200 | — | 2026-12-04T04:33:53.641Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/89ad8177-cc82-4054-a037-7afbc467c49f/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/89ad8177-cc82-4054-a037-7afbc467c49f | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/lists/cmx8hnu6q0028ig6g8gwqohhs/items/cmx8hnv4a002aig6g6mp7phj3 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/lists/cmx8hnu6q0028ig6g8gwqohhs | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/notes/cmx8hnw20002cig6g0h57wduk | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma/reminders/cmx8hnwzu002eig6g64nkuzeg | 204 | — | — | — | 766 | pass | pass |
| DELETE /api/v1/households/cmx8hnqxl0026ig6gnwo3nwma | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 89 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 59 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 209 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 233 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T03:05:01.180Z | false | 1064 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 56 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 45 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 18 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T04:34:05.678Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/d58c768d-235f-4289-877d-f51e0dca88e6 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T04:34:07.487Z | false | 23 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T04:34:07.487Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8hodmm002vig6gjj179xbb/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8hmw3j001hig6g37h7v0na | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-8819e8688be787cb23ac | 200 | 1 | 2026-12-04T04:34:02.667Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx8ho9wr0004ig900nul71nb | 200 | — | 2026-12-04T04:34:02.667Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx8ho9wr0004ig900nul71nb | 200 | — | 2026-12-04T04:34:02.667Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 58 | — | false | 80 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 62 | 2026-12-04T04:33:21.629Z | false | 271 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 10 | 2026-12-04T04:30:01.926Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T04:34:05.037Z | false | 26 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T04:34:10.507Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 17 | 2026-12-04T04:34:10.518Z | false | 24 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8hmw3j001hig6g37h7v0na | 200 | 23 | 2026-12-04T04:34:10.554Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 45 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:34:11.105Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T04:34:12.934Z | false | 30 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8hohty003yig6g0gnaycvv | 200 | — | 2026-12-04T04:34:12.934Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmx8hohty003yig6g0gnaycvv/results | 200 | 0 | 2026-12-04T04:34:12.934Z | false | 24 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx8hohty003yig6g0gnaycvv/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8hogf4003tig6g66xksgbe/experiments | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/experiments/cmx8hohty003yig6g0gnaycvv/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T04:34:14.764Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8hogf4003tig6g66xksgbe/releases?version=0.0.0-audit.probe92968f82a576d58c | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/releases/cmx8hojov0045ig6gs6njvq2x/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8hesdm002kigsc88swtzmy/translation?language=et | 200 | — | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/translations | 200 | 1 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx5q84me05ijig4gdfvis39m/briefing/audio?lang=et | 200 | — | — | false | 87 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 335 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/narration | 200 | — | — | false | 358 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/devices/cmx8hogf4003tig6g66xksgbe/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/feedback | 201 | — | 2026-12-04T04:34:18.970Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8hogf4003tig6g66xksgbe/feature-flags | 200 | 45 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8hmw3j001hig6g37h7v0na&paired=true&online=true | 200 | 1 | 2026-12-04T04:34:19.570Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx8hogf4003tig6g66xksgbe | 200 | — | 2026-12-04T04:34:19.570Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T04:34:20.183Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8honfb004fig6g7xvjx1m4 | 200 | — | 2026-12-04T04:34:20.183Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8hogf4003tig6g66xksgbe | 200 | 1 | 2026-12-04T04:34:20.183Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8honfb004fig6g7xvjx1m4 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T04:34:22.003Z | false | 34 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T04:34:22.003Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8hogf4003tig6g66xksgbe/broadcasts | 200 | 1 | 2026-12-04T04:34:22.003Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8hootv004pig6gv50lx6vc | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8ho9ww0005ig90y2lftjeo | 200 | — | 2026-12-04T04:34:23.195Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T04:34:23.195Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8ho9ww0005ig90y2lftjeo | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T04:34:18.970Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8ho9x10007ig904uvixrps | 200 | — | 2026-12-04T04:34:02.678Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx8hogf4003tig6g66xksgbe/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8hogf4003tig6g66xksgbe/log-consents | 201 | — | 2026-12-04T04:34:25.005Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8hogf4003tig6g66xksgbe/log-requests | 202 | — | 2026-12-04T04:34:25.617Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx8hogf4003tig6g66xksgbe/log-requests | 200 | 1 | 2026-12-04T04:34:25.617Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8hogf4003tig6g66xksgbe/log-requests | 200 | 1 | 2026-12-04T04:34:25.617Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8hogf4003tig6g66xksgbe/log-requests/cmx8horm90059ig6gzmwqg48q/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8hogf4003tig6g66xksgbe/log-requests/cmx8horm90059ig6gzmwqg48q | 200 | 1 | 2026-12-04T04:34:25.617Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx8hogf4003tig6g66xksgbe/log-consents/cmx8hor590055ig6g2937fjxm | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 28 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 48 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 11 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 68 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 63 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 48 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 375 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 15 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:34:36.487Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx8hp006005iig6gibzgu12v/status | 200 | — | 2026-12-04T04:34:36.487Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T04:34:36.487Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8hp006005iig6gibzgu12v | 200 | — | 2026-12-04T04:34:36.487Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx8hp006005iig6gibzgu12v/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8hp006005iig6gibzgu12v/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmx8hp006005iig6gibzgu12v/feed | 200 | 80 | 2026-12-04T04:34:38.963Z | false | 3347 | pass | pass |
| POST /api/v1/devices/cmx8hp006005iig6gibzgu12v/events | 202 | — | — | — | 103 | pass | pass |
| POST /api/v1/devices/cmx8hp006005iig6gibzgu12v/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T04:34:42.920Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8hp006005iig6gibzgu12v/actions | 201 | — | 2026-12-04T04:34:43.519Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8hp006005iig6gibzgu12v/actions | 200 | 1 | 2026-12-04T04:34:43.519Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx8hp006005iig6gibzgu12v/actions/cmx8hp5fj006dig6gxd3nphmd/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8hp006005iig6gibzgu12v/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 13 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/PoiW1yBnmdEO | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T04:34:45.338Z | false | 46 | pass | pass |
| DELETE /api/v1/me/devices/cmx8hp006005iig6gibzgu12v | 204 | — | — | — | 34 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 316 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 307 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 326 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 119 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T04:22:31.000Z | false | 2015 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 110 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 92 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 206 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1427 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 407 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 234 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 458 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 32 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 34 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 373/373. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
