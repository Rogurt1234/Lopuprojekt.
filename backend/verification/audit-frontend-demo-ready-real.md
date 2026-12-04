# Real backend endpoint audit (frontend-demo-ready-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 320 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 263 | pass | pass |
| GET /health/ready | 200 | — | — | — | 45 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2528 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 5 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T20:45:18.860Z | false | 29 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T20:17:51.000Z | true | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T20:37:49.000Z | true | 29 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 42 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 66 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 128 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 82 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T20:17:51.000Z | true | 108 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 301 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 416 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 12 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 421 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 256 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 26 | — | false | 174 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 179 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 400 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 319 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 25 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 459 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 224 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T20:37:49.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9g988v005rig6gnai1giio | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T20:45:37.823Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T20:45:37.823Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T20:45:37.978Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9gdquy0001ig5cho1ycstj | 200 | — | 2026-12-04T20:45:37.978Z | — | 27 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9gdqqn00bpig6ggeoxk70w | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 21 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9gdt2x00bsig6gjgcbl7tl | 200 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9gdt2x00bsig6gjgcbl7tl | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 8 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 350 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T20:45:43.885Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T20:32:30.000Z | false | 28 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T20:45:45.093Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T20:45:45.093Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9gdwcl00bxig6giqsof89x | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T20:45:45.012Z | — | 18 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T20:45:45.012Z | false | 24 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 39 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T20:37:49.000Z | false | 97 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 67 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 49 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 807 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | true | 63 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 118 | 2026-12-04T00:00:00.000Z | false | 105 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 302 | 2026-12-04T19:40:04.000Z | false | 289 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T19:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T19:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 208 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T20:45:00.000Z | true | 923 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T20:45:00.000Z | true | 812 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T20:18:41.000Z | false | 177 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 13 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 472 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T20:30:00.000Z | false | 185 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:40:00.000Z | false | 192 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T22:45:00.000Z | false | 199 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 215 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T20:35:48.000Z | false | 227 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T18:54:34.447Z | true | 2415 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T20:00:00.000Z | true | 28 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 31 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:54:44.000Z | true | 90 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796416800/0/0/0.png | 200 | — | — | — | 169 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:45:53.850Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T20:45:53.850Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T20:45:53.850Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9ge33t00c8ig6gbu0g4jng | 200 | — | 2026-12-04T20:45:53.850Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T20:45:55.107Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9ge42r0003ig5cfjgxyu9f/read | 200 | — | 2026-12-04T20:45:55.107Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T20:45:55.107Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 9054 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 150 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:45:56.875Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9ge5fu00cbig6g02agzpsl | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:45:58.092Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T20:45:59.935Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T20:46:00.534Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/ff14ed42-48b8-4764-ab0e-088cac2bc32c | 200 | 0 | 2026-12-04T20:46:00.525Z | false | 10 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/c84fa03f-155e-4086-81d9-d8e2ce6a92a1 | 200 | — | 2026-12-04T20:45:59.935Z | false | 8 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/ff14ed42-48b8-4764-ab0e-088cac2bc32c/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9ge6dn00ccig6gaozh0dpp/home | 200 | — | 2026-12-04T20:46:00.525Z | false | 21 | pass | pass |
| POST /api/v1/devices/cmx9ge6dn00ccig6gaozh0dpp/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9ge6dn00ccig6gaozh0dpp/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T20:46:05.970Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9ge6dn00ccig6gaozh0dpp/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9ge6dn00ccig6gaozh0dpp/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/ff14ed42-48b8-4764-ab0e-088cac2bc32c | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T20:46:09.000Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T20:46:09.000Z | false | 11 | pass | pass |
| GET /api/v1/households/cmx9geeso00crig6g1ns97i1g | 200 | 0 | 2026-12-04T20:46:09.000Z | false | 10 | pass | pass |
| PATCH /api/v1/households/cmx9geeso00crig6g1ns97i1g | 200 | — | 2026-12-04T20:46:09.000Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx9geeso00crig6g1ns97i1g/space | 200 | — | 2026-12-04T20:46:09.000Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9geeso00crig6g1ns97i1g/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/lists | 201 | — | 2026-12-04T20:46:13.239Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9geeso00crig6g1ns97i1g/lists/cmx9gei2e00cuig6gn9r0vm9i | 200 | — | 2026-12-04T20:46:13.239Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/lists/cmx9gei2e00cuig6gn9r0vm9i/items | 201 | — | 2026-12-04T20:46:14.445Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9geeso00crig6g1ns97i1g/lists/cmx9gei2e00cuig6gn9r0vm9i/items/cmx9geizx00cwig6gazorqbpb | 200 | — | 2026-12-04T20:46:14.445Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/notes | 201 | — | 2026-12-04T20:46:15.665Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9geeso00crig6g1ns97i1g/notes/cmx9gejxs00czig6gon2e5ei3 | 200 | — | 2026-12-04T20:46:15.665Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/reminders | 201 | — | 2026-12-04T20:46:16.875Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9geeso00crig6g1ns97i1g/reminders/cmx9gekvf00d1ig6g08tioc4l | 200 | — | 2026-12-04T20:46:16.875Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9geeso00crig6g1ns97i1g/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:46:18.686Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx9geeso00crig6g1ns97i1g/devices/cmx9gem9q00d2ig6gukjvo2ei | 200 | — | 2026-12-04T20:46:09.000Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmx9gem9q00d2ig6gukjvo2ei/household | 200 | — | 2026-12-04T20:46:16.875Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9gem9q00d2ig6gukjvo2ei/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9gem9q00d2ig6gukjvo2ei/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/devices/cmx9gem9q00d2ig6gukjvo2ei | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T20:46:22.326Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/a74b29b3-78ad-4759-8d79-b9002c0a747f | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T20:46:23.634Z | false | 380 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 244 | pass | pass |
| PATCH /api/v1/me/calendars/connections/ced58351-fbd3-43b3-8901-e73f67e8dc16 | 200 | — | 2026-12-04T20:46:23.634Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/ced58351-fbd3-43b3-8901-e73f67e8dc16/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/ced58351-fbd3-43b3-8901-e73f67e8dc16 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/lists/cmx9gei2e00cuig6gn9r0vm9i/items/cmx9geizx00cwig6gazorqbpb | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/lists/cmx9gei2e00cuig6gn9r0vm9i | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/notes/cmx9gejxs00czig6gon2e5ei3 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g/reminders/cmx9gekvf00d1ig6g08tioc4l | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9geeso00crig6g1ns97i1g | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 80 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 75 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 126 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T20:05:01.197Z | false | 1108 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T20:46:35.423Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/d684d865-d37d-4156-a9e0-b415d4a103a0 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T20:46:37.229Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T20:46:37.229Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9gf0ks00dnig6gtez2bbkx/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9gdone00bmig6g10gclk72 | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b0bd9d4bf9fcf7be869f | 200 | 1 | 2026-12-04T20:46:32.410Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx9gewuy0004ig5ch93qgkyy | 200 | — | 2026-12-04T20:46:32.410Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx9gewuy0004ig5ch93qgkyy | 200 | — | 2026-12-04T20:46:32.410Z | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 83 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T20:45:54.204Z | false | 437 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T20:45:00.172Z | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T20:46:35.014Z | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T20:46:40.251Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 44 | 2026-12-04T20:46:40.263Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9gdone00bmig6g10gclk72 | 200 | 23 | 2026-12-04T20:46:40.299Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 25 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:46:40.846Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T20:46:42.676Z | false | 32 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9gf4s400erig6gwvhguhof | 200 | — | 2026-12-04T20:46:42.676Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmx9gf4s400erig6gwvhguhof/results | 200 | 0 | 2026-12-04T20:46:42.676Z | false | 30 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/me/experiments/cmx9gf4s400erig6gwvhguhof/events | 202 | — | — | false | 19 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9gf3da00emig6guz3edem0/experiments | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/experiments/cmx9gf4s400erig6gwvhguhof/events | 202 | — | — | false | 24 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T20:46:44.514Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9gf3da00emig6guz3edem0/releases?version=0.0.0-audit.probe4517d0a18d7b15d3 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/releases/cmx9gf6n100ezig6ggom8h8bv/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9fo3zq0054ig04yzd600wu/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/translations | 200 | 1 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9c9lv600h1ig9skhis49bu/briefing/audio?lang=et | 200 | — | — | true | 76 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | true | 69 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/narration | 200 | — | — | true | 85 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9foea40013ig8s3bb57pny/coverage | 200 | 2 | 2026-12-04T20:18:41.000Z | false | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/coverage | 200 | 2 | 2026-12-04T20:18:41.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 39 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T20:42:00.182Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T20:13:18.448Z | false | 29 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 18 | 2026-12-04T20:13:18.507Z | false | 30 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T20:46:49.321Z | false | 25 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9gf3da00emig6guz3edem0/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/feedback | 201 | — | 2026-12-04T20:46:50.522Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9gf3da00emig6guz3edem0/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9gdone00bmig6g10gclk72&paired=true&online=true | 200 | 1 | 2026-12-04T20:46:51.127Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9gf3da00emig6guz3edem0 | 200 | — | 2026-12-04T20:46:51.127Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T20:46:51.737Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9gfbrt00fnig6gtrh7ser5 | 200 | — | 2026-12-04T20:46:51.737Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9gf3da00emig6guz3edem0 | 200 | 1 | 2026-12-04T20:46:51.737Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9gfbrt00fnig6gtrh7ser5 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T20:46:53.545Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T20:46:53.545Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9gf3da00emig6guz3edem0/broadcasts | 200 | 1 | 2026-12-04T20:46:53.545Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9gfd6000fxig6gc6s0g3ir | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9gewv50005ig5cv9l0ysc0 | 200 | — | 2026-12-04T20:46:54.760Z | false | 22 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T20:46:54.760Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9gewv50005ig5cv9l0ysc0 | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T20:46:50.522Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9gewvb0007ig5cqoparqpm | 200 | — | 2026-12-04T20:46:32.423Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx9gf3da00emig6guz3edem0/log-consents | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/devices/cmx9gf3da00emig6guz3edem0/log-consents | 201 | — | 2026-12-04T20:46:56.560Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9gf3da00emig6guz3edem0/log-requests | 202 | — | 2026-12-04T20:46:57.173Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9gf3da00emig6guz3edem0/log-requests | 200 | 1 | 2026-12-04T20:46:57.173Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9gf3da00emig6guz3edem0/log-requests | 200 | 1 | 2026-12-04T20:46:57.173Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx9gf3da00emig6guz3edem0/log-requests/cmx9gffyt00giig6gcdtsftx0/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9gf3da00emig6guz3edem0/log-requests/cmx9gffyt00giig6gcdtsftx0 | 200 | 1 | 2026-12-04T20:46:57.173Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx9gf3da00emig6guz3edem0/log-consents/cmx9gffhr00geig6gaccieusr | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 55 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 149 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 206 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 71 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 359 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 6 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:47:08.025Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/status | 200 | — | 2026-12-04T20:47:08.025Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T20:47:08.025Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx9gfoc900h4ig6g3i9ty3rc | 200 | — | 2026-12-04T20:47:08.025Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/feed | 200 | 80 | 2026-12-04T20:47:10.482Z | true | 2529 | pass | pass |
| POST /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/events | 202 | — | — | — | 66 | pass | pass |
| POST /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T20:47:13.614Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/actions | 201 | — | 2026-12-04T20:47:14.219Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/actions | 200 | 1 | 2026-12-04T20:47:14.219Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/actions/cmx9gft4b00hrig6gpc3981bz/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9gfoc900h4ig6g3i9ty3rc/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 10 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/vaMCTAfsICQR | 302 | — | — | — | 20 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T20:47:16.036Z | false | 53 | pass | pass |
| DELETE /api/v1/me/devices/cmx9gfoc900h4ig6g3i9ty3rc | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 301 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 287 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 315 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 361 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T20:18:41.000Z | true | 91 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=et | 200 | 5 | — | true | 83 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=en | 200 | 5 | — | true | 73 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 77 | 2026-12-04T20:46:57.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T20:47:20.000Z | false | 199 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1310 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 27 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 426 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 233 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T20:47:23.000Z | false | 78 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T20:47:23.000Z | false | 81 | pass | pass · Replay strictly after Last-Event-ID 5241 |

Passed 384/384. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
