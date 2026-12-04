# Real backend endpoint audit (frontend-device-feed-frozen)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 198 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 184 | pass | pass |
| GET /health/ready | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2461 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 6 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T21:25:50.758Z | false | 27 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T21:12:07.000Z | true | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T21:16:54.000Z | true | 31 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | true | 2422 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 47 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T21:16:54.000Z | false | 107 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 290 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T21:09:00.000Z | false | 339 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | true | 4829 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 268 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 22 | — | false | 184 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 142 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 402 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 315 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 39 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T21:16:54.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9hlggm002rigdsbad60mnz | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T21:26:17.070Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T21:26:17.070Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T21:26:17.170Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9hu0ya0001ig582vytup7p | 200 | — | 2026-12-04T21:26:17.170Z | — | 93 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9hu0vi000qigggv2jsblgd | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9hu37e000tigggh17kyeh6 | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9hu37e000tigggh17kyeh6 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 367 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T21:26:23.114Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T21:09:00.000Z | false | 25 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T21:26:24.320Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T21:26:24.320Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9hu6gw000xigggd6690bb4 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T21:26:20.012Z | — | 17 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T21:26:20.012Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 37 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T21:16:54.000Z | false | 93 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 2468 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 44 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2468 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 342 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 120 | 2026-12-04T00:00:00.000Z | false | 104 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 302 | 2026-12-04T19:40:04.000Z | false | 301 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T20:55:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T20:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 196 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T20:58:38.000Z | true | 2617 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T20:58:38.000Z | true | 2648 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T20:45:00.000Z | false | 137 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 357 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 401 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T21:10:00.000Z | false | 183 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:50:00.000Z | true | 302 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T23:15:00.000Z | false | 211 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | true | 315 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T20:48:23.000Z | true | 343 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T19:29:47.096Z | true | 301 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | true | 329 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | true | 310 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T21:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 26 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T20:58:38.000Z | false | 74 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:50:00.000Z | true | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796417400/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T21:26:39.799Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T21:26:39.799Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T21:26:39.799Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9huieu0024iggg32xf51l0 | 200 | — | 2026-12-04T21:26:39.799Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T21:26:41.062Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9hujdy0003ig58zljc12u8/read | 200 | — | 2026-12-04T21:26:41.062Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T21:26:41.062Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 9249 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T21:26:42.823Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9hukqv0026igggj64alufg | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:26:44.028Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T21:26:45.870Z | false | 46 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T21:26:46.465Z | false | 37 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/bdb7795c-85be-43c0-9913-b1673d33e4af | 200 | 0 | 2026-12-04T21:26:46.456Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/4232de3c-686b-4dd5-888f-bd6cfe04e26c | 200 | — | 2026-12-04T21:26:45.870Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/bdb7795c-85be-43c0-9913-b1673d33e4af/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9huloc0027igggzpn4unue/home | 200 | — | 2026-12-04T21:26:46.456Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9huloc0027igggzpn4unue/home/actions | 409 | — | — | — | 30 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9huloc0027igggzpn4unue/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T21:26:51.870Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9huloc0027igggzpn4unue/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9huloc0027igggzpn4unue/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/bdb7795c-85be-43c0-9913-b1673d33e4af | 204 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T21:26:54.899Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T21:26:54.899Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9huu2a0029iggga8w8rl7l | 200 | 0 | 2026-12-04T21:26:54.899Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9huu2a0029iggga8w8rl7l | 200 | — | 2026-12-04T21:26:54.899Z | false | 35 | pass | pass |
| GET /api/v1/households/cmx9huu2a0029iggga8w8rl7l/space | 200 | — | 2026-12-04T21:26:54.899Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9huu2a0029iggga8w8rl7l/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/lists | 201 | — | 2026-12-04T21:26:59.158Z | false | 127 | pass | pass |
| PATCH /api/v1/households/cmx9huu2a0029iggga8w8rl7l/lists/cmx9huxcl002bigggeku8pevx | 200 | — | 2026-12-04T21:26:59.158Z | false | 77 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/lists/cmx9huxcl002bigggeku8pevx/items | 201 | — | 2026-12-04T21:27:00.686Z | false | 370 | pass | pass |
| PATCH /api/v1/households/cmx9huu2a0029iggga8w8rl7l/lists/cmx9huxcl002bigggeku8pevx/items/cmx9huyj2002diggg7qca9g7c | 200 | — | 2026-12-04T21:27:00.686Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/notes | 201 | — | 2026-12-04T21:27:01.570Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9huu2a0029iggga8w8rl7l/notes/cmx9huz7m002figggxk3lyoad | 200 | — | 2026-12-04T21:27:01.570Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/reminders | 201 | — | 2026-12-04T21:27:02.790Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9huu2a0029iggga8w8rl7l/reminders/cmx9hv05i002higggf0w8rqbq | 200 | — | 2026-12-04T21:27:02.790Z | false | 39 | pass | pass |
| POST /api/v1/households/cmx9huu2a0029iggga8w8rl7l/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:27:04.607Z | — | 24 | pass | pass |
| PUT /api/v1/households/cmx9huu2a0029iggga8w8rl7l/devices/cmx9hv1jz002iiggg2hq8d1v9 | 200 | — | 2026-12-04T21:26:54.899Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9hv1jz002iiggg2hq8d1v9/household | 200 | — | 2026-12-04T21:27:02.790Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9hv1jz002iiggg2hq8d1v9/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9hv1jz002iiggg2hq8d1v9/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/devices/cmx9hv1jz002iiggg2hq8d1v9 | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T21:27:08.242Z | false | 40 | pass | pass |
| DELETE /api/v1/me/parcels/72090651-ee7d-4ff2-adf3-bd6160d2b684 | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T21:27:09.466Z | false | 225 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 162 | pass | pass |
| PATCH /api/v1/me/calendars/connections/65139208-7f6a-4644-988d-f4654d6ec598 | 200 | — | 2026-12-04T21:27:09.466Z | false | 24 | pass | pass |
| POST /api/v1/me/calendars/connections/65139208-7f6a-4644-988d-f4654d6ec598/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/65139208-7f6a-4644-988d-f4654d6ec598 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/lists/cmx9huxcl002bigggeku8pevx/items/cmx9huyj2002diggg7qca9g7c | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/lists/cmx9huxcl002bigggeku8pevx | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/notes/cmx9huz7m002figggxk3lyoad | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l/reminders/cmx9hv05i002higggf0w8rqbq | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9huu2a0029iggga8w8rl7l | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 92 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 76 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 136 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T21:05:01.166Z | false | 1135 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T21:27:21.458Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/76a48213-1855-4eb5-9ed6-a8626b6fe394 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T21:27:23.278Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T21:27:23.278Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9hvfym002yigggdx6cnj7p/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9htyst000migggtk6icphu | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-ca54ab3e32f480b5d7ba | 200 | 1 | 2026-12-04T21:27:18.427Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/users/cmx9hvc7v0004ig582xplm02z | 200 | — | 2026-12-04T21:27:18.427Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx9hvc7v0004ig582xplm02z | 200 | — | 2026-12-04T21:27:18.427Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 90 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T21:26:38.013Z | false | 507 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T21:25:12.786Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T21:27:25.011Z | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T21:27:26.355Z | false | 22 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 48 | 2026-12-04T21:27:26.369Z | false | 29 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9htyst000migggtk6icphu | 200 | 23 | 2026-12-04T21:27:26.408Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 23 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:27:26.961Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T21:27:28.803Z | false | 23 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9hvk820041igggsq957lc5 | 200 | — | 2026-12-04T21:27:28.803Z | false | 27 | pass | pass |
| GET /api/v1/admin/experiments/cmx9hvk820041igggsq957lc5/results | 200 | 0 | 2026-12-04T21:27:28.803Z | false | 23 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx9hvk820041igggsq957lc5/events | 202 | — | — | false | 73 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9hvisw003wigggd4oo46ee/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/experiments/cmx9hvk820041igggsq957lc5/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T21:27:30.654Z | false | 31 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9hvisw003wigggd4oo46ee/releases?version=0.0.0-audit.probeb405afc128ecf515 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/releases/cmx9hvm3p0048igggwunr1xwv/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9hgrlr002iig4s74okyjat/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/translations | 200 | 1 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9dpthe005vig382823j37d/briefing/audio?lang=et | 200 | — | — | false | 88 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 98 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/narration | 200 | — | — | false | 103 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9gr6bz0013ig1c6wrnpva3/coverage | 200 | 2 | 2026-12-04T20:19:52.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/coverage | 200 | 2 | 2026-12-04T20:19:52.000Z | false | 30 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 40 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T21:22:17.767Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T20:59:38.849Z | false | 30 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-04T20:59:38.901Z | false | 29 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T21:27:35.454Z | false | 24 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9hvisw003wigggd4oo46ee/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/analytics/events | 202 | — | — | false | 20 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/feedback | 201 | — | 2026-12-04T21:27:36.657Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9hvisw003wigggd4oo46ee/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9htyst000migggtk6icphu&paired=true&online=true | 200 | 1 | 2026-12-04T21:27:37.253Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9hvisw003wigggd4oo46ee | 200 | — | 2026-12-04T21:27:37.253Z | false | 18 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T21:27:37.871Z | false | 33 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9hvr7z004viggg151op5bp | 200 | — | 2026-12-04T21:27:37.871Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9hvisw003wigggd4oo46ee | 200 | 1 | 2026-12-04T21:27:37.871Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9hvr7z004viggg151op5bp | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T21:27:39.687Z | false | 29 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T21:27:39.687Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9hvisw003wigggd4oo46ee/broadcasts | 200 | 1 | 2026-12-04T21:27:39.687Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9hvsmf0055igggk2uu382v | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9hvc810005ig581scmzpbp | 200 | — | 2026-12-04T21:27:40.894Z | false | 31 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T21:27:40.894Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9hvc810005ig581scmzpbp | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T21:27:36.657Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9hvc880007ig581en0kkmo | 200 | — | 2026-12-04T21:27:18.440Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx9hvisw003wigggd4oo46ee/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9hvisw003wigggd4oo46ee/log-consents | 201 | — | 2026-12-04T21:27:42.705Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9hvisw003wigggd4oo46ee/log-requests | 202 | — | 2026-12-04T21:27:43.365Z | false | 64 | pass | pass |
| GET /api/v1/admin/devices/cmx9hvisw003wigggd4oo46ee/log-requests | 200 | 1 | 2026-12-04T21:27:43.365Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx9hvisw003wigggd4oo46ee/log-requests | 200 | 1 | 2026-12-04T21:27:43.365Z | false | 26 | pass | pass |
| POST /api/v1/devices/cmx9hvisw003wigggd4oo46ee/log-requests/cmx9hvvgk005pigggol6sfrft/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9hvisw003wigggd4oo46ee/log-requests/cmx9hvvgk005pigggol6sfrft | 200 | 1 | 2026-12-04T21:27:43.365Z | false | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmx9hvisw003wigggd4oo46ee/log-consents/cmx9hvuy8005ligggh54mwc56 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 28 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 60 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 72 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 376 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 19 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:27:54.227Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9hw3ub005yigggezsanw1t/status | 200 | — | 2026-12-04T21:27:54.227Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T21:27:54.227Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmx9hw3ub005yigggezsanw1t | 200 | — | 2026-12-04T21:27:54.227Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9hw3ub005yigggezsanw1t/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9hw3ub005yigggezsanw1t/display-settings | 200 | 11 | — | — | 36 | pass | pass |
| GET /api/v1/devices/cmx9hw3ub005yigggezsanw1t/feed | 200 | 80 | 2026-12-04T21:27:56.712Z | true | 1178 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9hw3ub005yigggezsanw1t/events | 202 | — | — | — | 57 | pass | pass |
| POST /api/v1/devices/cmx9hw3ub005yigggezsanw1t/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T21:27:58.487Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9hw3ub005yigggezsanw1t/actions | 201 | — | 2026-12-04T21:27:59.100Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9hw3ub005yigggezsanw1t/actions | 200 | 1 | 2026-12-04T21:27:59.100Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9hw3ub005yigggezsanw1t/actions/cmx9hw7lo006pigggwclqsz07/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9hw3ub005yigggezsanw1t/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 131 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 13 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/Vghc8UYxR1Zb | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T21:28:00.915Z | true | 50 | pass | pass |
| DELETE /api/v1/me/devices/cmx9hw3ub005yigggezsanw1t | 204 | — | — | — | 28 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 284 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 291 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 315 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 391 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T21:16:54.000Z | false | 119 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=et | 200 | 5 | — | false | 94 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=en | 200 | 5 | — | false | 86 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 244 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1249 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 416 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 228 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 497 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T22:05:01.266Z | false | 73 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T22:06:04.167700+00:00 | false | 76 | pass | pass · Replay strictly after Last-Event-ID 5325 |

Passed 384/384. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
