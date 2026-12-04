# Real backend endpoint audit (frontend-ready-phase1-fresh-source-retry)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 45 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 13 | — | — | 14 | pass | pass |
| GET /health/ready | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2512 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T20:11:31.187Z | false | 21 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 12 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T19:28:59.000Z | true | 102 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T19:48:39.000Z | true | 43 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 56 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 32 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 261 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 9 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T19:28:59.000Z | false | 62 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 56 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T17:47:05.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 9 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 317 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 329 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 43 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 27 | — | false | 171 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 474 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 500 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 321 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 42 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T19:48:39.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9efhjd00sfigssfhctasr7 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T20:11:50.278Z | — | 21 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T20:11:50.278Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T20:11:50.389Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9f6ad00001igegc0yx6txz | 200 | — | 2026-12-04T20:11:50.389Z | — | 34 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9f6a9x00d2igjssr7zs7j8 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9f6cm000d4igjsqlicytlp | 200 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9f6cm000d4igjsqlicytlp | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 39 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 8 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 60 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-10 | false | 353 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 58 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T20:11:56.369Z | — | 96 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T19:46:00.000Z | false | 52 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T20:11:57.538Z | — | 22 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T20:11:57.538Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9f6fvl00d8igjs218k6hvv | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-04T20:03:37.508Z | — | 18 | pass | pass |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-04T20:03:37.508Z | false | 32 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 25 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 50 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T19:48:39.000Z | false | 64 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 888 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 71 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 971 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 15 | 2026-12-04T17:14:47.000Z | false | 65 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 24 | 2026-12-04T00:00:00.000Z | false | 247 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 162 | 2026-12-04T19:40:04.000Z | false | 2297 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 46 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T19:55:00.000Z | false | 259 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T19:45:00.000Z | false | 105 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 62 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 3 | 2026-12-04T20:00:00.000Z | true | 1112 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T20:00:00.000Z | true | 245 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T19:30:00.000Z | false | 83 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | true | 346 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 504 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T20:00:00.000Z | false | 268 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:10:00.000Z | false | 273 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T22:00:00.000Z | false | 206 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 228 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T20:02:01.000Z | false | 321 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 0 | — | true | 333 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 582 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 353 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T20:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796415000/0/0/0.png | 200 | — | — | — | 186 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:12:08.621Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T20:12:08.621Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T20:12:08.621Z | — | 19 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9f6ofg00diigjs1cs2iqh3 | 200 | — | 2026-12-04T20:12:08.621Z | — | 16 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T20:12:09.900Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx9f6pf00003igegqhbf2rjs/read | 200 | — | 2026-12-04T20:12:09.900Z | — | 34 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T20:12:09.900Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 404 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:12:11.657Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9f6qrt00dkigjsxeds6x7n | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:12:12.872Z | — | 38 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T20:12:14.725Z | false | 75 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T20:12:15.314Z | false | 51 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/f43f5081-e395-4ec0-af66-458a3a927689 | 200 | 0 | 2026-12-04T20:12:15.301Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ec5b0416-de05-418b-9cb8-790a0464a280 | 200 | — | 2026-12-04T20:12:14.725Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 31 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/f43f5081-e395-4ec0-af66-458a3a927689/switch | 409 | — | — | — | 31 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 28 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9f6rpk00dligjs4dhzwqob/home | 200 | — | 2026-12-04T20:12:15.301Z | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9f6rpk00dligjs4dhzwqob/home/actions | 409 | — | — | — | 36 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9f6rpk00dligjs4dhzwqob/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T20:12:20.735Z | false | 28 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9f6rpk00dligjs4dhzwqob/home-commands/claim | 200 | — | — | false | 32 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9f6rpk00dligjs4dhzwqob/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/f43f5081-e395-4ec0-af66-458a3a927689 | 204 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T20:12:23.772Z | false | 25 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T20:12:23.772Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx9f704c00dnigjswqme3hc2 | 200 | 0 | 2026-12-04T20:12:23.772Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx9f704c00dnigjswqme3hc2 | 200 | — | 2026-12-04T20:12:23.772Z | false | 68 | pass | pass |
| GET /api/v1/households/cmx9f704c00dnigjswqme3hc2/space | 200 | — | 2026-12-04T20:12:23.772Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9f704c00dnigjswqme3hc2/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/invites/missing | 204 | — | — | — | 34 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/lists | 201 | — | 2026-12-04T20:12:28.020Z | false | 69 | pass | pass |
| PATCH /api/v1/households/cmx9f704c00dnigjswqme3hc2/lists/cmx9f73ec00dpigjs88vhhzqt | 200 | — | 2026-12-04T20:12:28.020Z | false | 59 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/lists/cmx9f73ec00dpigjs88vhhzqt/items | 201 | — | 2026-12-04T20:12:29.239Z | false | 61 | pass | pass |
| PATCH /api/v1/households/cmx9f704c00dnigjswqme3hc2/lists/cmx9f73ec00dpigjs88vhhzqt/items/cmx9f74c600drigjsts302e0t | 200 | — | 2026-12-04T20:12:29.239Z | false | 65 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/notes | 201 | — | 2026-12-04T20:12:30.451Z | false | 48 | pass | pass |
| PATCH /api/v1/households/cmx9f704c00dnigjswqme3hc2/notes/cmx9f759u00dtigjswxvc7emu | 200 | — | 2026-12-04T20:12:30.451Z | false | 54 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/reminders | 201 | — | 2026-12-04T20:12:31.668Z | false | 65 | pass | pass |
| PATCH /api/v1/households/cmx9f704c00dnigjswqme3hc2/reminders/cmx9f767o00dvigjs0iarsw9b | 200 | — | 2026-12-04T20:12:31.668Z | false | 44 | pass | pass |
| POST /api/v1/households/cmx9f704c00dnigjswqme3hc2/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:12:33.475Z | — | 32 | pass | pass |
| PUT /api/v1/households/cmx9f704c00dnigjswqme3hc2/devices/cmx9f77lu00dwigjsri64516y | 200 | — | 2026-12-04T20:12:23.772Z | false | 57 | pass | pass |
| GET /api/v1/devices/cmx9f77lu00dwigjsri64516y/household | 200 | — | 2026-12-04T20:12:31.668Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9f77lu00dwigjsri64516y/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9f77lu00dwigjsri64516y/household/actions | 200 | — | — | false | 69 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/devices/cmx9f77lu00dwigjsri64516y | 204 | — | — | — | 68 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T20:12:37.113Z | false | 57 | pass | pass |
| DELETE /api/v1/me/parcels/99967e8c-3dee-4fec-9e22-ba56b417b3a3 | 204 | — | — | — | 40 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T20:12:38.399Z | false | 404 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 281 | pass | pass |
| PATCH /api/v1/me/calendars/connections/d1d91104-7faa-421e-8e82-916e1c3f756c | 200 | — | 2026-12-04T20:12:38.399Z | false | 57 | pass | pass |
| POST /api/v1/me/calendars/connections/d1d91104-7faa-421e-8e82-916e1c3f756c/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d1d91104-7faa-421e-8e82-916e1c3f756c | 204 | — | — | — | 71 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/lists/cmx9f73ec00dpigjs88vhhzqt/items/cmx9f74c600drigjsts302e0t | 204 | — | — | — | 40 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/lists/cmx9f73ec00dpigjs88vhhzqt | 204 | — | — | — | 53 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/notes/cmx9f759u00dtigjswxvc7emu | 204 | — | — | — | 53 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2/reminders/cmx9f767o00dvigjs0iarsw9b | 204 | — | — | — | 63 | pass | pass |
| DELETE /api/v1/households/cmx9f704c00dnigjswqme3hc2 | 204 | — | — | — | 44 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T21:45:00.000Z | false | 193 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 1 | 2026-12-05 | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 1 | 2026-12-05 | false | 54 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 1 | 2026-12-05 | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-05T19:00:00.000Z | false | 80 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 14 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 18 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 40 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 53 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 42 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T20:12:49.331Z | false | 46 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/5f7b95f4-3935-4cb8-908d-24ab60a6ad93 | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T20:12:51.150Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T20:12:51.150Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9f7l8t00h0igjs2kl93nez/label | 200 | — | — | false | 33 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9f686q00cyigjs6glao6sv | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-db1133024d7a3d1e5387 | 200 | 1 | 2026-12-04T20:12:46.320Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmx9f7hin0004igegfujmkp9f | 200 | — | 2026-12-04T20:12:46.320Z | false | 35 | pass | pass |
| PATCH /api/v1/admin/users/cmx9f7hin0004igegfujmkp9f | 200 | — | 2026-12-04T20:12:46.320Z | false | 29 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 37 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T20:12:45.814Z | false | 64 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 17 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T20:03:37.508Z | false | 26 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T20:12:54.196Z | false | 35 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 3 | 2026-12-04T20:12:54.223Z | false | 52 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9f686q00cyigjs6glao6sv | 200 | 23 | 2026-12-04T20:12:54.295Z | false | 49 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 45 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 31 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:12:54.791Z | — | 33 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T20:12:56.624Z | false | 31 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9f7pgw00i3igjskggrqd10 | 200 | — | 2026-12-04T20:12:56.624Z | false | 28 | pass | pass |
| GET /api/v1/admin/experiments/cmx9f7pgw00i3igjskggrqd10/results | 200 | 0 | 2026-12-04T20:12:56.624Z | false | 36 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/me/experiments/cmx9f7pgw00i3igjskggrqd10/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/experiments/cmx9f7pgw00i3igjskggrqd10/events | 202 | — | — | false | 21 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T20:12:58.485Z | false | 32 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/releases?version=0.0.0-audit.probeda051db6780ae626 | 200 | 0 | — | false | 27 | pass | pass |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/releases/cmx9f7rc500iaigjsqndaugca/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9eff4e00fbigssi3vg8kx9/translation?language=et | 200 | — | — | false | 13 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 13 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/translations | 200 | 1 | — | false | 47 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9efkqh01xjigssgle2cawq/briefing/audio?lang=et | 200 | — | — | false | 30 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/narration | 200 | — | — | false | 70 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9efkqh01xjigssgle2cawq/coverage | 200 | 2 | 2026-12-03T07:15:29.000Z | false | 37 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/coverage | 200 | 2 | 2026-12-03T07:15:29.000Z | false | 49 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9efkq201xaigssbfhi3xq9/summary | 200 | 3 | 2026-12-04T10:50:31.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/story-summary | 200 | 3 | 2026-12-04T10:50:31.000Z | false | 60 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T19:50:53.164Z | false | 21 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T20:03:37.508Z | false | 35 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 2 | 2026-12-04T20:03:37.552Z | false | 36 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T20:13:03.297Z | false | 31 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/analytics-settings | 200 | — | — | false | 48 | pass | pass |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/analytics/events | 202 | — | — | false | 21 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/feedback | 201 | — | 2026-12-04T20:13:04.499Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9f686q00cyigjs6glao6sv&paired=true&online=true | 200 | 1 | 2026-12-04T20:13:05.109Z | false | 21 | pass | pass |
| GET /api/v1/admin/devices/cmx9f7o1z00hyigjsyojvfzj3 | 200 | — | 2026-12-04T20:13:05.109Z | false | 25 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T20:13:05.723Z | false | 30 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9f7whm00ixigjsryl0lh69 | 200 | — | 2026-12-04T20:13:05.723Z | false | 30 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9f7o1z00hyigjsyojvfzj3 | 200 | 1 | 2026-12-04T20:13:05.723Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9f7whm00ixigjsryl0lh69 | 204 | — | — | — | 36 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T20:13:07.553Z | false | 48 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T20:13:07.553Z | false | 41 | pass | pass |
| GET /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/broadcasts | 200 | 1 | 2026-12-04T20:13:07.553Z | false | 59 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9f7xwh00j7igjspbquyhl8 | 204 | — | — | — | 40 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9f7hj00005igeg9q2428s4 | 200 | — | 2026-12-04T20:13:08.757Z | false | 34 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T20:13:08.757Z | false | 37 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9f7hj00005igeg9q2428s4 | 204 | — | — | — | 45 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T20:13:04.499Z | false | 52 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9f7hjc0007igego1jvx0po | 200 | — | 2026-12-04T20:12:46.344Z | false | 38 | pass | pass |
| GET /api/v1/me/devices/cmx9f7o1z00hyigjsyojvfzj3/log-consents | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/devices/cmx9f7o1z00hyigjsyojvfzj3/log-consents | 201 | — | 2026-12-04T20:13:10.579Z | false | 30 | pass | pass |
| POST /api/v1/admin/devices/cmx9f7o1z00hyigjsyojvfzj3/log-requests | 202 | — | 2026-12-04T20:13:11.203Z | false | 45 | pass | pass |
| GET /api/v1/admin/devices/cmx9f7o1z00hyigjsyojvfzj3/log-requests | 200 | 1 | 2026-12-04T20:13:11.203Z | false | 25 | pass | pass |
| GET /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/log-requests | 200 | 1 | 2026-12-04T20:13:11.203Z | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9f7o1z00hyigjsyojvfzj3/log-requests/cmx9f80pv00jrigjskdugrslw/result | 200 | — | — | false | 25 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9f7o1z00hyigjsyojvfzj3/log-requests/cmx9f80pv00jrigjskdugrslw | 200 | 1 | 2026-12-04T20:13:11.203Z | false | 17 | pass | pass |
| DELETE /api/v1/me/devices/cmx9f7o1z00hyigjsyojvfzj3/log-consents/cmx9f808j00jnigjsrn7t34g7 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-10T21:00:00.000Z | true | 37 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 28 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 77 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 71 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 76 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 71 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 104 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 83 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 61 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 59 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 50 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 402 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 18 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:13:22.092Z | — | 36 | pass | pass |
| GET /api/v1/devices/cmx9f894b00k0igjsl86rixtq/status | 200 | — | 2026-12-04T20:13:22.092Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T20:13:22.092Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9f894b00k0igjsl86rixtq | 200 | — | 2026-12-04T20:13:22.092Z | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9f894b00k0igjsl86rixtq/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9f894b00k0igjsl86rixtq/display-settings | 200 | 11 | — | — | 65 | pass | pass |
| GET /api/v1/devices/cmx9f894b00k0igjsl86rixtq/feed | 200 | 80 | 2026-12-04T20:13:24.587Z | true | 3419 | pass | pass |
| POST /api/v1/devices/cmx9f894b00k0igjsl86rixtq/events | 202 | — | — | — | 80 | pass | pass |
| POST /api/v1/devices/cmx9f894b00k0igjsl86rixtq/heartbeat | 200 | 0 | — | — | 23 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-04T20:13:28.610Z | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9f894b00k0igjsl86rixtq/actions | 201 | — | 2026-12-04T20:13:29.216Z | — | 37 | pass | pass |
| GET /api/v1/devices/cmx9f894b00k0igjsl86rixtq/actions | 200 | 1 | 2026-12-04T20:13:29.216Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9f894b00k0igjsl86rixtq/actions/cmx9f8em800kjigjs37tihhd6/ack | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9f894b00k0igjsl86rixtq/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 17 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 16 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/lwKVg_ySptcq | 302 | — | — | — | 39 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T20:13:31.027Z | false | 70 | pass | pass |
| DELETE /api/v1/me/devices/cmx9f894b00k0igjsl86rixtq | 204 | — | — | — | 37 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 28 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 319 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 302 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 330 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 433 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 42 | 2026-12-04T19:28:59.000Z | false | 46 | pass | pass |
| GET /api/v1/events/cmx9efkom01wfigss22po3blo/briefing?language=et | 200 | 5 | — | false | 29 | pass | pass |
| GET /api/v1/events/cmx9efkom01wfigss22po3blo/briefing?language=en | 200 | 5 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 70 | 2026-12-04T20:13:35.000Z | false | 189 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 128 | 2026-12-04T20:13:35.000Z | false | 234 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 296 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 405 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 1194 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 2104 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | true | 998 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 740 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | true | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 150 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 192 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 1615 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T19:04:36.000Z | false | 31 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T19:04:35.000Z | false | 68 | pass | pass · Replay strictly after Last-Event-ID 1 |

Passed 383/383. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
