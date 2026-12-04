# Real backend endpoint audit (phase2-classifiers)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 40 | — | — | 169 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 40 | — | — | 134 | pass | pass |
| GET /health/ready | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2542 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 11 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 192 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T09:55:00.000Z | true | 69 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T10:16:04.000Z | true | 66 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 37 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 53 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 287 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 77 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 10 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 9 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T10:13:00.000Z | false | 2503 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 264 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T09:28:52.000Z | false | 460 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 162 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 410 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 299 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 171 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 186 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 496 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 361 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 27 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 37 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T10:16:04.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx8u1blr00ppig4wxky85x3e | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T10:33:23.259Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T10:33:23.259Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T10:33:23.458Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8uiebm0005iguk8n6cu09u | 200 | — | 2026-12-04T10:33:23.458Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8uie62001yignw7vgkuvs3 | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 16 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 19 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8uigi60020ignwwi4hhjwc | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8uigi60020ignwwi4hhjwc | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1064 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T10:33:29.789Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T10:13:09.000Z | false | 29 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 40 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T10:33:30.990Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T10:33:30.990Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8uik4u0024ignwic77g6ei | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T10:33:30.057Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T10:33:30.057Z | false | 20 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T10:16:04.000Z | false | 81 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T09:18:08.230Z | false | 726 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 2448 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2522 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1089 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 93 | 2026-12-04T00:00:00.000Z | false | 1696 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 211 | 2026-12-04T10:15:22.000Z | false | 2607 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T09:55:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T09:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 103 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T10:30:00.000Z | true | 366 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T10:30:00.000Z | true | 653 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 7 | 2026-12-04T10:00:00.000Z | false | 134 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 2424 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 302 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 517 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T10:20:00.000Z | false | 186 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T10:30:00.000Z | false | 241 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T12:30:00.000Z | false | 207 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 755 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T10:23:39.000Z | false | 259 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T09:08:35.484Z | true | 2408 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 435 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 22 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T10:00:00.000Z | true | 35 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 44 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T09:29:49.000Z | false | 2802 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T10:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796380200/0/0/0.png | 200 | — | — | — | 180 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T10:33:55.096Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T10:33:55.096Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T10:33:55.096Z | — | 18 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8uj2qf002jignwswl3tkw9 | 200 | — | 2026-12-04T10:33:55.096Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T10:33:56.369Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx8uj3pt0007igukbkih017s/read | 200 | — | 2026-12-04T10:33:56.369Z | — | 22 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T10:33:56.369Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 6491 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T10:33:58.117Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8uj52d002lignw2ndh1vwf | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:33:59.324Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T10:34:01.151Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T10:34:01.749Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/eaa15783-60bb-46a4-a0ec-1c2fc7fb7b0d | 200 | 0 | 2026-12-04T10:34:01.739Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/6602e4e4-6265-4d0b-a176-420037cb956a | 200 | — | 2026-12-04T10:34:01.151Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/eaa15783-60bb-46a4-a0ec-1c2fc7fb7b0d/switch | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8uj5zv002mignw6cnpc10s/home | 200 | — | 2026-12-04T10:34:01.739Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8uj5zv002mignw6cnpc10s/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8uj5zv002mignw6cnpc10s/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T10:34:07.161Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8uj5zv002mignw6cnpc10s/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8uj5zv002mignw6cnpc10s/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/eaa15783-60bb-46a4-a0ec-1c2fc7fb7b0d | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T10:34:10.193Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T10:34:10.193Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8ujedt002oignw2cr5o44g | 200 | 0 | 2026-12-04T10:34:10.193Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx8ujedt002oignw2cr5o44g | 200 | — | 2026-12-04T10:34:10.193Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx8ujedt002oignw2cr5o44g/space | 200 | — | 2026-12-04T10:34:10.193Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8ujedt002oignw2cr5o44g/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/lists | 201 | — | 2026-12-04T10:34:14.413Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8ujedt002oignw2cr5o44g/lists/cmx8ujhn1002qignwfu3st7py | 200 | — | 2026-12-04T10:34:14.413Z | false | 41 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/lists/cmx8ujhn1002qignwfu3st7py/items | 201 | — | 2026-12-04T10:34:15.634Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8ujedt002oignw2cr5o44g/lists/cmx8ujhn1002qignwfu3st7py/items/cmx8ujikx002signwb7hn57tz | 200 | — | 2026-12-04T10:34:15.634Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/notes | 201 | — | 2026-12-04T10:34:16.841Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmx8ujedt002oignw2cr5o44g/notes/cmx8ujjig002uignwnnyb5cib | 200 | — | 2026-12-04T10:34:16.841Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/reminders | 201 | — | 2026-12-04T10:34:18.066Z | false | 41 | pass | pass |
| PATCH /api/v1/households/cmx8ujedt002oignw2cr5o44g/reminders/cmx8ujkgh002wignwtggnhyul | 200 | — | 2026-12-04T10:34:18.066Z | false | 38 | pass | pass |
| POST /api/v1/households/cmx8ujedt002oignw2cr5o44g/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:34:19.881Z | — | 25 | pass | pass |
| PUT /api/v1/households/cmx8ujedt002oignw2cr5o44g/devices/cmx8ujlux002xignwyqynm941 | 200 | — | 2026-12-04T10:34:10.193Z | false | 42 | pass | pass |
| GET /api/v1/devices/cmx8ujlux002xignwyqynm941/household | 200 | — | 2026-12-04T10:34:18.066Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8ujlux002xignwyqynm941/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8ujlux002xignwyqynm941/household/actions | 200 | — | — | false | 43 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/devices/cmx8ujlux002xignwyqynm941 | 204 | — | — | — | 41 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T10:34:23.517Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/afc393bb-2742-4016-9614-828435a638e6 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T10:34:24.763Z | false | 244 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 174 | pass | pass |
| PATCH /api/v1/me/calendars/connections/2da530e5-1012-4ef6-8057-8e416ca96106 | 200 | — | 2026-12-04T10:34:24.763Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/2da530e5-1012-4ef6-8057-8e416ca96106/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/2da530e5-1012-4ef6-8057-8e416ca96106 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/lists/cmx8ujhn1002qignwfu3st7py/items/cmx8ujikx002signwb7hn57tz | 204 | — | — | — | 161 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/lists/cmx8ujhn1002qignwfu3st7py | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/notes/cmx8ujjig002uignwnnyb5cib | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g/reminders/cmx8ujkgh002wignwtggnhyul | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8ujedt002oignw2cr5o44g | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 45 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 89 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T10:05:00.694Z | false | 1090 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 38 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T10:34:36.504Z | false | 26 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/7f941cbf-8000-4321-b557-21492d233072 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T10:34:38.311Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T10:34:38.311Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8uk02u003dignwi61yd3yv/label | 200 | — | — | false | 27 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8uic5w001vignwlhs2m9dl | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-7807b54bb3efb788c1ff | 200 | 1 | 2026-12-04T10:34:33.479Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx8ujwcn0008igukaycr9a6i | 200 | — | 2026-12-04T10:34:33.479Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx8ujwcn0008igukaycr9a6i | 200 | — | 2026-12-04T10:34:33.479Z | false | 25 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 95 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T10:33:52.569Z | false | 394 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T10:33:49.258Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T10:34:40.007Z | false | 26 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T10:34:41.334Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 26 | 2026-12-04T10:34:41.345Z | false | 25 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8uic5w001vignwlhs2m9dl | 200 | 23 | 2026-12-04T10:34:41.380Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:34:41.930Z | — | 24 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T10:34:43.759Z | false | 30 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8uk4a7004gignwr1ogn23r | 200 | — | 2026-12-04T10:34:43.759Z | false | 26 | pass | pass |
| GET /api/v1/admin/experiments/cmx8uk4a7004gignwr1ogn23r/results | 200 | 0 | 2026-12-04T10:34:43.759Z | false | 24 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx8uk4a7004gignwr1ogn23r/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/experiments/cmx8uk4a7004gignwr1ogn23r/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T10:34:45.596Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/releases?version=0.0.0-audit.probe2568ddbaf64e779a | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/releases/cmx8uk65e004nignwm4cw4qz9/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8u189r00pbig4w227qiha8/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/translations | 200 | 1 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8q4aby00dqigz09mtp7sx1/briefing/audio?lang=et | 200 | — | — | false | 102 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 25 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/narration | 200 | — | — | false | 46 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8u5eao003yigmctgh3hkaj/coverage | 200 | 2 | 2026-12-04T10:09:50.000Z | false | 83 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/coverage | 200 | 2 | 2026-12-04T10:09:50.000Z | false | 44 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8qtl5i00jmig7weiwfhmdp/summary | 200 | 2 | 2026-12-04T08:22:12.000Z | false | 59 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/story-summary | 200 | 2 | 2026-12-04T08:22:12.000Z | false | 50 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T10:20:01.375Z | false | 16 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T10:34:52.077Z | false | 21 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/feedback | 201 | — | 2026-12-04T10:34:53.285Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8uic5w001vignwlhs2m9dl&paired=true&online=true | 200 | 1 | 2026-12-04T10:34:53.883Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx8uk2ve004bignw27fg6qe4 | 200 | — | 2026-12-04T10:34:53.883Z | false | 18 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T10:34:54.496Z | false | 26 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8ukckf005aignwyfeiygd3 | 200 | — | 2026-12-04T10:34:54.496Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8uk2ve004bignw27fg6qe4 | 200 | 1 | 2026-12-04T10:34:54.496Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8ukckf005aignwyfeiygd3 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T10:34:56.317Z | false | 25 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T10:34:56.317Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/broadcasts | 200 | 1 | 2026-12-04T10:34:56.317Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8ukdz0005kignwmisdz821 | 204 | — | — | — | 22 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8ujwct0009iguki4koyl5g | 200 | — | 2026-12-04T10:34:57.525Z | false | 29 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T10:34:57.525Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8ujwct0009iguki4koyl5g | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T10:34:53.285Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8ujwcy000bigukyjxtwdho | 200 | — | 2026-12-04T10:34:33.491Z | false | 25 | pass | pass |
| GET /api/v1/me/devices/cmx8uk2ve004bignw27fg6qe4/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8uk2ve004bignw27fg6qe4/log-consents | 201 | — | 2026-12-04T10:34:59.327Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8uk2ve004bignw27fg6qe4/log-requests | 202 | — | 2026-12-04T10:34:59.943Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmx8uk2ve004bignw27fg6qe4/log-requests | 200 | 1 | 2026-12-04T10:34:59.943Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/log-requests | 200 | 1 | 2026-12-04T10:34:59.943Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8uk2ve004bignw27fg6qe4/log-requests/cmx8ukgrq0064ignwd3acy40q/result | 200 | — | — | false | 31 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8uk2ve004bignw27fg6qe4/log-requests/cmx8ukgrq0064ignwd3acy40q | 200 | 1 | 2026-12-04T10:34:59.943Z | false | 60 | pass | pass |
| DELETE /api/v1/me/devices/cmx8uk2ve004bignw27fg6qe4/log-consents/cmx8ukgam0060ignw1gzs6pxz | 204 | — | — | — | 115 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 42 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 63 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 282 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 926 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 820 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 92 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 65 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 61 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 506 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 12 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:35:11.416Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/status | 200 | — | 2026-12-04T10:35:11.416Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T10:35:11.416Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8ukpmg006dignwqu9oho9w | 200 | — | 2026-12-04T10:35:11.416Z | — | 115 | pass | pass |
| GET /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/display-settings | 200 | 11 | — | — | 70 | pass | pass |
| GET /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/feed | 200 | 80 | 2026-12-04T10:35:13.910Z | true | 3795 | pass | pass |
| POST /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/events | 202 | — | — | — | 55 | pass | pass |
| POST /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T10:35:18.312Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/actions | 201 | — | 2026-12-04T10:35:18.912Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/actions | 200 | 1 | 2026-12-04T10:35:18.912Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/actions/cmx8ukveo0071ignwqtxqrk5m/ack | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/devices/cmx8ukpmg006dignwqu9oho9w/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 361 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/3flwvzZ3w-uj | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T10:35:20.724Z | false | 93 | pass | pass |
| DELETE /api/v1/me/devices/cmx8ukpmg006dignwqu9oho9w | 204 | — | — | — | 2324 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 72 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 487 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 317 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 317 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 129 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T10:26:46.000Z | false | 2233 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=et | 200 | 5 | — | false | 92 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=en | 200 | 5 | — | false | 82 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 243 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 240 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 35 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 35 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 2153 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 953 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 311 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 30 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 286 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 501 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 46 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 51 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 382/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
