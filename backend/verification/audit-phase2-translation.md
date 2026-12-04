# Real backend endpoint audit (phase2-translation)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 37 | — | — | 98 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 37 | — | — | 78 | pass | pass |
| GET /health/ready | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 579 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T03:55:46.000Z | false | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T04:03:42.000Z | false | 23 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T03:55:46.000Z | false | 776 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 189 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 297 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 377 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 220 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 27 | — | false | 175 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 112 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 361 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 281 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 18 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 32 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T04:03:42.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8gos9b002nigwcfpf9615j | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T04:08:25.152Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T04:08:25.152Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T04:08:25.196Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8grbl70001igioo65rbm2u | 200 | — | 2026-12-04T04:08:25.196Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8grbjz000jigykolkak9ac | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8grdw9000ligykyrbl2par | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8grdw9000ligykyrbl2par | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 939 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T04:08:31.564Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T03:53:32.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T04:08:32.766Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T04:08:32.766Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8grhfi000pigykn3xh5zib | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T04:08:30.042Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T04:08:30.042Z | false | 22 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 28 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T04:03:42.000Z | false | 79 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-03T19:25:14.899Z | false | 50 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2508 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 16 | 2026-12-03T22:45:20.000Z | false | 914 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 69 | 2026-12-04T00:00:00.000Z | false | 75 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 176 | 2026-12-04T03:49:06.000Z | false | 152 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T02:55:00.000Z | false | 121 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T02:45:00.000Z | false | 69 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 94 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T04:00:00.000Z | true | 325 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T04:00:00.000Z | true | 339 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-04T03:55:46.000Z | false | 93 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 493 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T03:20:00.000Z | true | 126 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T04:00:00.000Z | false | 189 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T06:00:00.000Z | false | 204 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 207 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T03:58:26.000Z | false | 194 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | true | 2409 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T04:00:00.000Z | true | 22 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 18 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T02:21:36.000Z | false | 1699 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T04:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796356800/0/0/0.png | 200 | — | — | — | 201 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T04:08:44.250Z | — | 19 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T04:08:44.250Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T04:08:44.250Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8grqah0015igykcmidnykc | 200 | — | 2026-12-04T04:08:44.250Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T04:08:45.510Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx8grr9i0003igio9883qyxs/read | 200 | — | 2026-12-04T04:08:45.510Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T04:08:45.510Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 6040 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T04:08:47.264Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8grsm70017igykz5czz1yh | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:08:48.477Z | — | 43 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 12 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T04:08:50.319Z | false | 58 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T04:08:50.908Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5757aa41-da56-47df-8039-f39bd38cd269 | 200 | 0 | 2026-12-04T04:08:50.899Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/4ecec432-cf84-4e07-829e-87499dfde392 | 200 | — | 2026-12-04T04:08:50.319Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5757aa41-da56-47df-8039-f39bd38cd269/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8grtjw0018igykkp8spzl0/home | 200 | — | 2026-12-04T04:08:50.899Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8grtjw0018igykkp8spzl0/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8grtjw0018igykkp8spzl0/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T04:08:56.326Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8grtjw0018igykkp8spzl0/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8grtjw0018igykkp8spzl0/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5757aa41-da56-47df-8039-f39bd38cd269 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T04:08:59.357Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T04:08:59.357Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8gs1y5001aigykq4203dfx | 200 | 0 | 2026-12-04T04:08:59.357Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8gs1y5001aigykq4203dfx | 200 | — | 2026-12-04T04:08:59.357Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx8gs1y5001aigykq4203dfx/space | 200 | — | 2026-12-04T04:08:59.357Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8gs1y5001aigykq4203dfx/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/lists | 201 | — | 2026-12-04T04:09:03.579Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8gs1y5001aigykq4203dfx/lists/cmx8gs57f001cigyk42g0wjw7 | 200 | — | 2026-12-04T04:09:03.579Z | false | 39 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/lists/cmx8gs57f001cigyk42g0wjw7/items | 201 | — | 2026-12-04T04:09:04.798Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8gs1y5001aigykq4203dfx/lists/cmx8gs57f001cigyk42g0wjw7/items/cmx8gs65a001eigyks2nyc0oi | 200 | — | 2026-12-04T04:09:04.798Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/notes | 201 | — | 2026-12-04T04:09:06.004Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8gs1y5001aigykq4203dfx/notes/cmx8gs72s001gigykjwltwogj | 200 | — | 2026-12-04T04:09:06.004Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/reminders | 201 | — | 2026-12-04T04:09:07.226Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmx8gs1y5001aigykq4203dfx/reminders/cmx8gs80q001iigyk6s4r3yer | 200 | — | 2026-12-04T04:09:07.226Z | false | 38 | pass | pass |
| POST /api/v1/households/cmx8gs1y5001aigykq4203dfx/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:09:09.042Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx8gs1y5001aigykq4203dfx/devices/cmx8gs9f6001jigyk76a36zia | 200 | — | 2026-12-04T04:08:59.357Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx8gs9f6001jigyk76a36zia/household | 200 | — | 2026-12-04T04:09:07.226Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8gs9f6001jigyk76a36zia/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8gs9f6001jigyk76a36zia/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/devices/cmx8gs9f6001jigyk76a36zia | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T04:09:12.674Z | false | 36 | pass | pass |
| DELETE /api/v1/me/parcels/4539164a-0a8c-4d7f-8e0a-0dabddebb4e6 | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T04:09:14.964Z | false | 1275 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 174 | pass | pass |
| PATCH /api/v1/me/calendars/connections/148edc96-574a-4bd0-b640-884f9d40b640 | 200 | — | 2026-12-04T04:09:14.964Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/148edc96-574a-4bd0-b640-884f9d40b640/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 3 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/148edc96-574a-4bd0-b640-884f9d40b640 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/lists/cmx8gs57f001cigyk42g0wjw7/items/cmx8gs65a001eigyks2nyc0oi | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/lists/cmx8gs57f001cigyk42g0wjw7 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/notes/cmx8gs72s001gigykjwltwogj | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx/reminders/cmx8gs80q001iigyk6s4r3yer | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8gs1y5001aigykq4203dfx | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 64 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 59 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 105 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T03:05:01.180Z | false | 1272 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 15 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 42 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T04:09:26.749Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/23d5d60e-b009-4a3b-ac81-ed5868265075 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T04:09:28.563Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T04:09:28.563Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8gsohf001zigyk834erk7k/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8gr9gp000higyk5dp7o7hj | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-6334f3432ab14385a6e0 | 200 | 1 | 2026-12-04T04:09:23.730Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8gskr60004igiomlcynad1 | 200 | — | 2026-12-04T04:09:23.730Z | false | 57 | pass | pass |
| PATCH /api/v1/admin/users/cmx8gskr60004igiomlcynad1 | 200 | — | 2026-12-04T04:09:23.730Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 57 | — | false | 81 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 61 | 2026-12-04T04:08:42.990Z | false | 276 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 11 | 2026-12-04T04:08:04.964Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 17 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 35 | 2026-12-04T04:09:30.044Z | false | 24 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T04:09:31.591Z | false | 24 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 16 | 2026-12-04T04:09:31.606Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8gr9gp000higyk5dp7o7hj | 200 | 23 | 2026-12-04T04:09:31.639Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 42 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:09:32.182Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T04:09:34.006Z | false | 27 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8gssom0032igykhej9x1kt | 200 | — | 2026-12-04T04:09:34.006Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmx8gssom0032igykhej9x1kt/results | 200 | 0 | 2026-12-04T04:09:34.006Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx8gssom0032igykhej9x1kt/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/experiments/cmx8gssom0032igykhej9x1kt/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T04:09:35.840Z | false | 30 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/releases?version=0.0.0-audit.probe36d931cc7b72dbf3 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/releases/cmx8gsujp0039igyk3uy24etj/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8gopun002jigwckzhv783j/translation?language=et | 200 | — | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/translations | 200 | 1 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/feedback | 201 | — | 2026-12-04T04:09:39.440Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/feature-flags | 200 | 42 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/heartbeat | 200 | 0 | — | — | 58 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8gr9gp000higyk5dp7o7hj&paired=true&online=true | 200 | 1 | 2026-12-04T04:09:40.080Z | false | 30 | pass | pass |
| GET /api/v1/admin/devices/cmx8gsr9x002xigykmz7w5apc | 200 | — | 2026-12-04T04:09:40.080Z | false | 18 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T04:09:40.644Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8gsxsz003jigyk9ucpk64u | 200 | — | 2026-12-04T04:09:40.644Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8gsr9x002xigykmz7w5apc | 200 | 1 | 2026-12-04T04:09:40.644Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8gsxsz003jigyk9ucpk64u | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T04:09:42.460Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T04:09:42.460Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/broadcasts | 200 | 1 | 2026-12-04T04:09:42.460Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8gsz7f003tigykih5f7ttu | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8gskrc0005igio9ai8ij9q | 200 | — | 2026-12-04T04:09:43.667Z | false | 31 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T04:09:43.667Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8gskrc0005igio9ai8ij9q | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T04:09:39.440Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8gskri0007igio5mursshb | 200 | — | 2026-12-04T04:09:23.742Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx8gsr9x002xigykmz7w5apc/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8gsr9x002xigykmz7w5apc/log-consents | 201 | — | 2026-12-04T04:09:45.473Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx8gsr9x002xigykmz7w5apc/log-requests | 202 | — | 2026-12-04T04:09:46.086Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx8gsr9x002xigykmz7w5apc/log-requests | 200 | 1 | 2026-12-04T04:09:46.086Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/log-requests | 200 | 1 | 2026-12-04T04:09:46.086Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/log-requests/cmx8gt205004digyk6jky14mp/result | 200 | — | — | false | 19 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8gsr9x002xigykmz7w5apc/log-requests/cmx8gt205004digyk6jky14mp | 200 | 1 | 2026-12-04T04:09:46.086Z | false | 16 | pass | pass |
| DELETE /api/v1/me/devices/cmx8gsr9x002xigykmz7w5apc/log-consents/cmx8gt1j50049igykfjtxi37m | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 42 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 50 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 68 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 368 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:09:56.943Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx8gtadr004migykmrfy8xmb/status | 200 | — | 2026-12-04T04:09:56.943Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T04:09:56.943Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8gtadr004migykmrfy8xmb | 200 | — | 2026-12-04T04:09:56.943Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8gtadr004migykmrfy8xmb/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8gtadr004migykmrfy8xmb/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx8gtadr004migykmrfy8xmb/feed | 200 | 80 | 2026-12-04T04:09:59.398Z | false | 4080 | pass | pass |
| POST /api/v1/devices/cmx8gtadr004migykmrfy8xmb/events | 202 | — | — | — | 521 | pass | pass |
| POST /api/v1/devices/cmx8gtadr004migykmrfy8xmb/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T04:10:04.078Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8gtadr004migykmrfy8xmb/actions | 201 | — | 2026-12-04T04:10:04.697Z | — | 30 | pass | pass |
| GET /api/v1/devices/cmx8gtadr004migykmrfy8xmb/actions | 200 | 1 | 2026-12-04T04:10:04.697Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8gtadr004migykmrfy8xmb/actions/cmx8gtgd4005gigyk9g718mg4/ack | 200 | — | — | — | 54 | pass | pass |
| GET /api/v1/devices/cmx8gtadr004migykmrfy8xmb/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 935 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 15 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/Q8DIbAVfG7g_ | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T04:10:06.829Z | false | 48 | pass | pass |
| DELETE /api/v1/me/devices/cmx8gtadr004migykmrfy8xmb | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 576 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 307 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 305 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 320 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 114 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T04:03:42.000Z | false | 1844 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 88 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 88 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 197 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 199 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1389 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 878 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 411 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 230 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 31 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 34 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 369/369. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
