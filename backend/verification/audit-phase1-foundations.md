# Real backend endpoint audit (phase1-foundations)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 36 | — | — | 94 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 36 | — | — | 76 | pass | pass |
| GET /health/ready | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 490 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T02:33:00.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T03:21:37.000Z | false | 20 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 17 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 43 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T02:58:02.000Z | false | 792 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 196 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 301 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 371 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 228 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 13 | — | false | 143 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 120 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 361 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 289 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 18 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 39 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T03:21:37.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8fdaan002lig9k5z810ng7 | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T03:31:29.641Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T03:31:29.641Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T03:31:29.693Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8ffu3h0001ig4cksrimgmx | 200 | — | 2026-12-04T03:31:29.693Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8ffu21000jig7w0utbhtwu | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8ffwdx000lig7whpaprcqd | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8ffwdx000lig7whpaprcqd | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 933 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T03:31:36.025Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T03:05:59.000Z | false | 21 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T03:31:37.235Z | — | 16 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T03:31:37.235Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8ffzwz000pig7wf4ty0img | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T03:31:35.030Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T03:31:35.030Z | false | 22 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 28 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T03:21:37.000Z | false | 82 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 21 | 2026-12-03T19:25:14.899Z | false | 56 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 49 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1267 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T22:45:20.000Z | false | 969 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 68 | 2026-12-04T00:00:00.000Z | false | 68 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | false | 151 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T02:55:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T02:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 109 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T03:30:00.000Z | true | 322 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T03:30:00.000Z | true | 311 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T02:24:40.000Z | false | 93 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 506 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T03:20:00.000Z | false | 172 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T03:30:00.000Z | false | 185 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T05:30:00.000Z | false | 178 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 200 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T03:21:39.000Z | false | 220 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 2150 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T03:00:00.000Z | true | 21 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 17 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T02:21:36.000Z | false | 1605 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T03:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796355000/0/0/0.png | 200 | — | — | — | 174 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T03:31:47.020Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T03:31:47.020Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T03:31:47.020Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8fg7gs000zig7wm0ffj5g6 | 200 | — | 2026-12-04T03:31:47.020Z | — | 14 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T03:31:48.285Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8fg8fx0003ig4ckoxuuivu/read | 200 | — | 2026-12-04T03:31:48.285Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T03:31:48.285Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 5999 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T03:31:50.065Z | — | 41 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8fg9tc0011ig7wnm8lzppx | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:31:51.240Z | — | 31 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T03:31:53.085Z | false | 60 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T03:31:53.682Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5c5ab92d-a85f-45bf-af69-7d6591709801 | 200 | 0 | 2026-12-04T03:31:53.675Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/76738ba8-2ef9-4cf8-ad9c-b4378366b4ae | 200 | — | 2026-12-04T03:31:53.085Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5c5ab92d-a85f-45bf-af69-7d6591709801/switch | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8fgaq00012ig7wxc9266kx/home | 200 | — | 2026-12-04T03:31:53.675Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8fgaq00012ig7wxc9266kx/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8fgaq00012ig7wxc9266kx/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T03:31:59.102Z | false | 17 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8fgaq00012ig7wxc9266kx/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8fgaq00012ig7wxc9266kx/home-commands/audit-missing/result | 404 | — | — | — | 421 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5c5ab92d-a85f-45bf-af69-7d6591709801 | 204 | — | — | — | 177 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T03:32:02.144Z | false | 30 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T03:32:02.144Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8fgj4w0014ig7wrtuirioz | 200 | 0 | 2026-12-04T03:32:02.144Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8fgj4w0014ig7wrtuirioz | 200 | — | 2026-12-04T03:32:02.144Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/space | 200 | — | 2026-12-04T03:32:02.144Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/members/missing | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/lists | 201 | — | 2026-12-04T03:32:06.355Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/lists/cmx8fgmdv0016ig7wyk4g5za5 | 200 | — | 2026-12-04T03:32:06.355Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/lists/cmx8fgmdv0016ig7wyk4g5za5/items | 201 | — | 2026-12-04T03:32:07.559Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/lists/cmx8fgmdv0016ig7wyk4g5za5/items/cmx8fgnbb0018ig7wu5d36l7d | 200 | — | 2026-12-04T03:32:07.559Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/notes | 201 | — | 2026-12-04T03:32:08.771Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/notes/cmx8fgo8y001aig7w4l1uveq2 | 200 | — | 2026-12-04T03:32:08.771Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/reminders | 201 | — | 2026-12-04T03:32:09.982Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/reminders/cmx8fgp6m001cig7w4gquea1v | 200 | — | 2026-12-04T03:32:09.982Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:32:11.795Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/devices/cmx8fgqky001dig7wdvhuxbkp | 200 | — | 2026-12-04T03:32:02.144Z | false | 33 | pass | pass |
| GET /api/v1/devices/cmx8fgqky001dig7wdvhuxbkp/household | 200 | — | 2026-12-04T03:32:09.982Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8fgqky001dig7wdvhuxbkp/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8fgqky001dig7wdvhuxbkp/household/actions | 200 | — | — | false | 40 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/devices/cmx8fgqky001dig7wdvhuxbkp | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T03:32:15.428Z | false | 38 | pass | pass |
| DELETE /api/v1/me/parcels/7fd5919d-9c01-446e-985c-6af3d8111f77 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T03:32:16.652Z | false | 238 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 187 | pass | pass |
| PATCH /api/v1/me/calendars/connections/f9a550c5-6d99-46be-9549-3656d4715719 | 200 | — | 2026-12-04T03:32:16.652Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/f9a550c5-6d99-46be-9549-3656d4715719/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/f9a550c5-6d99-46be-9549-3656d4715719 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/lists/cmx8fgmdv0016ig7wyk4g5za5/items/cmx8fgnbb0018ig7wu5d36l7d | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/lists/cmx8fgmdv0016ig7wyk4g5za5 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/notes/cmx8fgo8y001aig7w4l1uveq2 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz/reminders/cmx8fgp6m001cig7w4gquea1v | 204 | — | — | — | 36 | pass | pass |
| DELETE /api/v1/households/cmx8fgj4w0014ig7wrtuirioz | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 57 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 52 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 48 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 46 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 88 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T03:05:01.180Z | false | 1072 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 84 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 39 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 16 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 15 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 41 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T03:32:28.432Z | false | 26 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/6df642fd-0b44-49fa-81db-da7bbfdc539c | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T03:32:30.242Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T03:32:30.242Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8fh4td001tig7wa5q0yt9r/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8ffryg000hig7w33ic49am | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-65eb539c2a4b196432d9 | 200 | 1 | 2026-12-04T03:32:25.422Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8fh13i0004ig4c06n2avst | 200 | — | 2026-12-04T03:32:25.422Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmx8fh13i0004ig4c06n2avst | 200 | — | 2026-12-04T03:32:25.422Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 83 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T03:31:45.149Z | false | 294 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 11 | 2026-12-04T03:30:00.221Z | false | 12 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 35 | 2026-12-04T03:32:30.053Z | false | 25 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T03:32:33.268Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 15 | 2026-12-04T03:32:33.281Z | false | 24 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8ffryg000hig7w33ic49am | 200 | 23 | 2026-12-04T03:32:33.313Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 39 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:32:33.874Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T03:32:35.730Z | false | 31 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8fh91u002wig7wlwymvhrn | 200 | — | 2026-12-04T03:32:35.730Z | false | 20 | pass | pass |
| GET /api/v1/admin/experiments/cmx8fh91u002wig7wlwymvhrn/results | 200 | 0 | 2026-12-04T03:32:35.730Z | false | 22 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/me/experiments/cmx8fh91u002wig7wlwymvhrn/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/experiments/cmx8fh91u002wig7wlwymvhrn/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T03:32:37.554Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/releases?version=0.0.0-audit.probe66b83f925b974d13 | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/releases/cmx8fhawp0033ig7woyw30wrt/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/analytics-settings | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/feedback | 201 | — | 2026-12-04T03:32:39.942Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/feature-flags | 200 | 39 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/heartbeat | 200 | 0 | — | — | 23 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8ffryg000hig7w33ic49am&paired=true&online=true | 200 | 1 | 2026-12-04T03:32:40.550Z | false | 18 | pass | pass |
| GET /api/v1/admin/devices/cmx8fh7ma002rig7wwgt97jj9 | 200 | — | 2026-12-04T03:32:40.550Z | false | 19 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T03:32:41.162Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8fhd8p003dig7whvv0jzc4 | 200 | — | 2026-12-04T03:32:41.162Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8fh7ma002rig7wwgt97jj9 | 200 | 1 | 2026-12-04T03:32:41.162Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8fhd8p003dig7whvv0jzc4 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T03:32:42.996Z | false | 26 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T03:32:42.996Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/broadcasts | 200 | 1 | 2026-12-04T03:32:42.996Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8fheno003nig7wzwrgoyo3 | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8fh13n0005ig4ct1kwrish | 200 | — | 2026-12-04T03:32:44.204Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T03:32:44.204Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8fh13n0005ig4ct1kwrish | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T03:32:39.942Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8fh13s0007ig4cpddvg3tg | 200 | — | 2026-12-04T03:32:25.432Z | false | 24 | pass | pass |
| GET /api/v1/me/devices/cmx8fh7ma002rig7wwgt97jj9/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/devices/cmx8fh7ma002rig7wwgt97jj9/log-consents | 201 | — | 2026-12-04T03:32:46.023Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8fh7ma002rig7wwgt97jj9/log-requests | 202 | — | 2026-12-04T03:32:46.633Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx8fh7ma002rig7wwgt97jj9/log-requests | 200 | 1 | 2026-12-04T03:32:46.633Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/log-requests | 200 | 1 | 2026-12-04T03:32:46.633Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8fh7ma002rig7wwgt97jj9/log-requests/cmx8fhhgp0047ig7wvruvmy9w/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8fh7ma002rig7wwgt97jj9/log-requests/cmx8fhhgp0047ig7wvruvmy9w | 200 | 1 | 2026-12-04T03:32:46.633Z | false | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmx8fh7ma002rig7wwgt97jj9/log-consents/cmx8fhgzr0043ig7wfzzk1ce2 | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 45 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 48 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 74 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 378 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:32:57.489Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/status | 200 | — | 2026-12-04T03:32:57.489Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T03:32:57.489Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8fhpu8004gig7w5m8f1sap | 200 | — | 2026-12-04T03:32:57.489Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/display-settings | 200 | 11 | — | — | 32 | pass | pass |
| GET /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/feed | 200 | 80 | 2026-12-04T03:32:59.945Z | false | 4361 | pass | pass |
| POST /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/events | 202 | — | — | — | 50 | pass | pass |
| POST /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T03:33:04.901Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/actions | 201 | — | 2026-12-04T03:33:05.505Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/actions | 200 | 1 | 2026-12-04T03:33:05.505Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/actions/cmx8fhw0w005aig7wwvrgmz77/ack | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/devices/cmx8fhpu8004gig7w5m8f1sap/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 816 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/dQpxck3pXHP- | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T03:33:07.316Z | false | 46 | pass | pass |
| DELETE /api/v1/me/devices/cmx8fhpu8004gig7w5m8f1sap | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 73 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 297 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 283 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 301 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 104 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T02:58:02.000Z | false | 1850 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 92 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 210 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1692 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 28 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 426 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 256 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 33 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 40 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 366/366. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
