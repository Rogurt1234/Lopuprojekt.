# Real backend endpoint audit (phase1-push-qualified)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 36 | — | — | 114 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 36 | — | — | 87 | pass | pass |
| GET /health/ready | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 559 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T02:13:39.000Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T02:19:09.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 65 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T02:13:39.000Z | false | 972 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 229 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 341 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 507 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 257 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 188 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 140 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 398 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T02:19:09.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8cxk4j002iignor61p9ie7 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T02:27:45.786Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T02:27:45.786Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T02:27:45.841Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8d5vld0001igjw0nbqmne1 | 200 | — | 2026-12-04T02:27:45.841Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8d5vjt000jigzw9va7mcek | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 18 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8d5xwa000ligzwqokt3l7p | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8d5xwa000ligzwqokt3l7p | 204 | — | — | — | 38 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1208 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T02:27:52.472Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T02:19:07.000Z | false | 30 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T02:27:53.675Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T02:27:53.675Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8d61mz000pigzwmlmx0gtu | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T02:27:50.008Z | — | 22 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T02:27:50.008Z | false | 24 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 18 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 37 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T02:19:09.000Z | false | 103 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 76 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 56 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1652 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 15 | 2026-12-03T22:45:20.000Z | false | 1270 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 65 | 2026-12-04T00:00:00.000Z | false | 91 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | false | 193 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T01:55:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T01:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 117 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T02:15:00.000Z | true | 334 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T02:15:00.000Z | true | 367 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T02:04:44.000Z | false | 124 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 661 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T02:20:00.000Z | false | 187 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T02:20:00.000Z | false | 198 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T04:15:00.000Z | false | 882 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 211 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T02:17:56.000Z | false | 328 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 1789 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T02:00:00.000Z | true | 28 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 22 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T01:02:00.000Z | false | 2300 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T02:20:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796350800/0/0/0.png | 200 | — | — | — | 193 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T02:28:05.801Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T02:28:05.801Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T02:28:05.801Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8d6azt000zigzwetwtj4o5 | 200 | — | 2026-12-04T02:28:05.801Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T02:28:07.068Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx8d6bz00003igjwofqb65p9/read | 200 | — | 2026-12-04T02:28:07.068Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T02:28:07.068Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 5828 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T02:28:08.823Z | — | 10 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8d6dbq0011igzw5y8qp92o | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 43 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:28:10.066Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T02:28:11.882Z | false | 40 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T02:28:12.486Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/14b714b7-db70-4f81-95f3-742a1eeeecbd | 200 | 0 | 2026-12-04T02:28:12.478Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/d6b33257-95ec-4fd6-89eb-cd1a828fe97e | 200 | — | 2026-12-04T02:28:11.882Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/14b714b7-db70-4f81-95f3-742a1eeeecbd/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8d6ea90012igzw7ogd86i5/home | 200 | — | 2026-12-04T02:28:12.478Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8d6ea90012igzw7ogd86i5/home/actions | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8d6ea90012igzw7ogd86i5/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T02:28:17.910Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8d6ea90012igzw7ogd86i5/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8d6ea90012igzw7ogd86i5/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/14b714b7-db70-4f81-95f3-742a1eeeecbd | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T02:28:20.944Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T02:28:20.944Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8d6mof0014igzwodzy7f4c | 200 | 0 | 2026-12-04T02:28:20.944Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8d6mof0014igzwodzy7f4c | 200 | — | 2026-12-04T02:28:20.944Z | false | 33 | pass | pass |
| GET /api/v1/households/cmx8d6mof0014igzwodzy7f4c/space | 200 | — | 2026-12-04T02:28:20.944Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8d6mof0014igzwodzy7f4c/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/lists | 201 | — | 2026-12-04T02:28:25.181Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8d6mof0014igzwodzy7f4c/lists/cmx8d6py50016igzw83or5ojs | 200 | — | 2026-12-04T02:28:25.181Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/lists/cmx8d6py50016igzw83or5ojs/items | 201 | — | 2026-12-04T02:28:26.394Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8d6mof0014igzwodzy7f4c/lists/cmx8d6py50016igzw83or5ojs/items/cmx8d6qvu0018igzwj5x484ef | 200 | — | 2026-12-04T02:28:26.394Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/notes | 201 | — | 2026-12-04T02:28:27.606Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx8d6mof0014igzwodzy7f4c/notes/cmx8d6rti001aigzwkf0kmlub | 200 | — | 2026-12-04T02:28:27.606Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/reminders | 201 | — | 2026-12-04T02:28:28.823Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8d6mof0014igzwodzy7f4c/reminders/cmx8d6srb001cigzwu1h7v05e | 200 | — | 2026-12-04T02:28:28.823Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8d6mof0014igzwodzy7f4c/notices/missing/read | 404 | — | — | — | 57 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:28:30.633Z | — | 33 | pass | pass |
| PUT /api/v1/households/cmx8d6mof0014igzwodzy7f4c/devices/cmx8d6u5l001digzwix9xiwot | 200 | — | 2026-12-04T02:28:20.944Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmx8d6u5l001digzwix9xiwot/household | 200 | — | 2026-12-04T02:28:28.823Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8d6u5l001digzwix9xiwot/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8d6u5l001digzwix9xiwot/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/devices/cmx8d6u5l001digzwix9xiwot | 204 | — | — | — | 43 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T02:28:34.267Z | false | 32 | pass | pass |
| DELETE /api/v1/me/parcels/3ab5ffa5-0fd6-4f6e-91d0-ebb3929a6189 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T02:28:36.523Z | false | 1263 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 181 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0d7994c3-a943-42d7-991b-0e67b54b051d | 200 | — | 2026-12-04T02:28:36.523Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/0d7994c3-a943-42d7-991b-0e67b54b051d/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0d7994c3-a943-42d7-991b-0e67b54b051d | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/lists/cmx8d6py50016igzw83or5ojs/items/cmx8d6qvu0018igzwj5x484ef | 204 | — | — | — | 41 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/lists/cmx8d6py50016igzw83or5ojs | 204 | — | — | — | 36 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/notes/cmx8d6rti001aigzwkf0kmlub | 204 | — | — | — | 53 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c/reminders/cmx8d6srb001cigzwu1h7v05e | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8d6mof0014igzwodzy7f4c | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 80 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 160 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T02:05:00.417Z | false | 1319 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 86 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 37 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 12 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 32 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T02:28:48.518Z | false | 24 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/9bb829e3-80c7-4c1e-bdf7-1ce8a91e9d74 | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T02:28:50.327Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T02:28:50.327Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8d79cn001tigzw5b5p2ws7/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8d5th8000higzwdybgx7g0 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-c5a777a0a99af26e4888 | 200 | 1 | 2026-12-04T02:28:45.509Z | false | 16 | pass | pass |
| PATCH /api/v1/admin/users/cmx8d75ms0004igjwltd1s5w3 | 200 | — | 2026-12-04T02:28:45.509Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx8d75ms0004igjwltd1s5w3 | 200 | — | 2026-12-04T02:28:45.509Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 92 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T02:28:03.195Z | false | 289 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 9 | 2026-12-04T02:24:01.611Z | false | 19 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 35 | 2026-12-04T02:28:50.014Z | false | 24 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T02:28:53.354Z | false | 18 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 11 | 2026-12-04T02:28:53.366Z | false | 26 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8d5th8000higzwdybgx7g0 | 200 | 23 | 2026-12-04T02:28:53.403Z | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 37 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:28:53.954Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/analytics-settings | 200 | — | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/feedback | 201 | — | 2026-12-04T02:28:56.376Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/feature-flags | 200 | 37 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8d5th8000higzwdybgx7g0&paired=true&online=true | 200 | 1 | 2026-12-04T02:28:56.978Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx8d7c5e002rigzwdmqjhynd | 200 | — | 2026-12-04T02:28:56.978Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T02:28:57.588Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8d7eyb0031igzw69rtr3si | 200 | — | 2026-12-04T02:28:57.588Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8d7c5e002rigzwdmqjhynd | 200 | 1 | 2026-12-04T02:28:57.588Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8d7eyb0031igzw69rtr3si | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T02:28:59.404Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T02:28:59.404Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/broadcasts | 200 | 1 | 2026-12-04T02:28:59.404Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8d7gcr003bigzw9j23fubf | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8d75my0005igjwh4gq3w3j | 200 | — | 2026-12-04T02:29:01.067Z | false | 496 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T02:29:01.067Z | false | 39 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8d75my0005igjwh4gq3w3j | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T02:28:56.376Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8d75n30007igjwh1kon9mi | 200 | — | 2026-12-04T02:28:45.520Z | false | 80 | pass | pass |
| GET /api/v1/me/devices/cmx8d7c5e002rigzwdmqjhynd/log-consents | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/devices/cmx8d7c5e002rigzwdmqjhynd/log-consents | 201 | — | 2026-12-04T02:29:02.424Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8d7c5e002rigzwdmqjhynd/log-requests | 202 | — | 2026-12-04T02:29:03.031Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx8d7c5e002rigzwdmqjhynd/log-requests | 200 | 1 | 2026-12-04T02:29:03.031Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/log-requests | 200 | 1 | 2026-12-04T02:29:03.031Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8d7c5e002rigzwdmqjhynd/log-requests/cmx8d7j5j003vigzw9jgp2yul/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8d7c5e002rigzwdmqjhynd/log-requests/cmx8d7j5j003vigzw9jgp2yul | 200 | 1 | 2026-12-04T02:29:03.031Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8d7c5e002rigzwdmqjhynd/log-consents/cmx8d7ion003rigzwnqxofqiu | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 32 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 51 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 73 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 430 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:29:13.899Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/status | 200 | — | 2026-12-04T02:29:13.899Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T02:29:13.899Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8d7rjf0044igzwnnu7rh9i | 200 | — | 2026-12-04T02:29:13.899Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/display-settings | 200 | 11 | — | — | 37 | pass | pass |
| GET /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/feed | 200 | 80 | 2026-12-04T02:29:16.370Z | false | 3469 | pass | pass |
| POST /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/events | 202 | — | — | — | 54 | pass | pass |
| POST /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T02:29:20.436Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/actions | 201 | — | 2026-12-04T02:29:21.038Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/actions | 200 | 1 | 2026-12-04T02:29:21.038Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/actions/cmx8d7x1q0050igzwhpnhbasq/ack | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/devices/cmx8d7rjf0044igzwnnu7rh9i/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 12 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/IdlQu542l5ze | 302 | — | — | — | 26 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 6 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T02:29:22.856Z | false | 57 | pass | pass |
| DELETE /api/v1/me/devices/cmx8d7rjf0044igzwnnu7rh9i | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 335 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 334 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 382 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 11 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 152 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T02:13:39.000Z | false | 2434 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 107 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 102 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 190 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 216 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1374 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 894 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 431 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 264 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 29 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 354/354. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
