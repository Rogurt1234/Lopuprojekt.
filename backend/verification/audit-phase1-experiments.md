# Real backend endpoint audit (phase1-experiments)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 36 | — | — | 105 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 36 | — | — | 76 | pass | pass |
| GET /health/ready | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 2523 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T02:33:00.000Z | false | 15 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T02:36:34.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 17 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 189 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T02:33:00.000Z | false | 766 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 193 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 289 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 389 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 220 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 2 | — | false | 118 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 113 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 353 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 292 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 18 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 33 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T02:36:34.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8dq4d6002nigjoezhhvr2p | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T03:00:58.829Z | — | 19 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T03:00:58.829Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T03:00:58.892Z | false | 13 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8eclfw0001ig702na5tiiy | 200 | — | 2026-12-04T03:00:58.892Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8ecle4001rigq0kv3x8rwv | 204 | — | — | — | 299 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8ecnpu001tigq0buziceto | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8ecnpu001tigq0buziceto | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1032 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T03:01:05.329Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T02:32:19.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T03:01:06.526Z | — | 17 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T03:01:06.526Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8ecrbx001xigq0xesxmenj | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T03:01:05.028Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T03:01:05.028Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 27 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T02:36:34.000Z | false | 77 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 21 | 2026-12-03T19:25:14.899Z | false | 748 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 1605 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1742 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T22:45:20.000Z | false | 898 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 68 | 2026-12-04T00:00:00.000Z | false | 1638 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | true | 2562 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T01:55:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T01:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 100 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 264 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T02:45:00.000Z | true | 138 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T02:45:00.000Z | true | 218 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T02:24:40.000Z | false | 100 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 15 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 462 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T02:50:00.000Z | false | 169 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T03:00:00.000Z | false | 393 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T05:00:00.000Z | false | 252 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 203 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T02:51:17.000Z | false | 195 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T03:00:00.000Z | true | 75 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 113 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T02:21:36.000Z | false | 2110 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T03:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796353200/0/0/0.png | 200 | — | — | — | 177 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T03:01:21.644Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T03:01:21.644Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T03:01:21.644Z | — | 26 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8ed2zw0028igq0luh4opnz | 200 | — | 2026-12-04T03:01:21.644Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T03:01:22.901Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8ed3ys0003ig70clw27u1e/read | 200 | — | 2026-12-04T03:01:22.901Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T03:01:22.901Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 5957 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T03:01:24.674Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8ed5c2002aigq0dfhxqjsa | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:01:25.880Z | — | 30 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T03:01:27.727Z | false | 48 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T03:01:28.337Z | false | 42 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/567c0ff7-0b6a-4881-ace5-d91b83c46d9a | 200 | 0 | 2026-12-04T03:01:28.325Z | false | 20 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ad874459-93b5-4c8e-9ae9-499285390cbb | 200 | — | 2026-12-04T03:01:27.727Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/567c0ff7-0b6a-4881-ace5-d91b83c46d9a/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8ed69j002bigq0lnilgdqy/home | 200 | — | 2026-12-04T03:01:28.325Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8ed69j002bigq0lnilgdqy/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8ed69j002bigq0lnilgdqy/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T03:01:33.750Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8ed69j002bigq0lnilgdqy/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8ed69j002bigq0lnilgdqy/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/567c0ff7-0b6a-4881-ace5-d91b83c46d9a | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T03:01:36.796Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T03:01:36.796Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8edeor002digq0o0xsvgh0 | 200 | 0 | 2026-12-04T03:01:36.796Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8edeor002digq0o0xsvgh0 | 200 | — | 2026-12-04T03:01:36.796Z | false | 38 | pass | pass |
| GET /api/v1/households/cmx8edeor002digq0o0xsvgh0/space | 200 | — | 2026-12-04T03:01:36.796Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx8edeor002digq0o0xsvgh0/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/lists | 201 | — | 2026-12-04T03:01:41.034Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8edeor002digq0o0xsvgh0/lists/cmx8edhyh002figq0yod4zeu3 | 200 | — | 2026-12-04T03:01:41.034Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/lists/cmx8edhyh002figq0yod4zeu3/items | 201 | — | 2026-12-04T03:01:42.244Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8edeor002digq0o0xsvgh0/lists/cmx8edhyh002figq0yod4zeu3/items/cmx8ediw3002higq0ed9z51ca | 200 | — | 2026-12-04T03:01:42.244Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/notes | 201 | — | 2026-12-04T03:01:43.442Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8edeor002digq0o0xsvgh0/notes/cmx8edjte002jigq0uojwsvo3 | 200 | — | 2026-12-04T03:01:43.442Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/reminders | 201 | — | 2026-12-04T03:01:44.648Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8edeor002digq0o0xsvgh0/reminders/cmx8edkqw002ligq05fsxch80 | 200 | — | 2026-12-04T03:01:44.648Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8edeor002digq0o0xsvgh0/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:01:46.449Z | — | 25 | pass | pass |
| PUT /api/v1/households/cmx8edeor002digq0o0xsvgh0/devices/cmx8edm4x002migq0pk9sak2v | 200 | — | 2026-12-04T03:01:36.796Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx8edm4x002migq0pk9sak2v/household | 200 | — | 2026-12-04T03:01:44.648Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8edm4x002migq0pk9sak2v/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8edm4x002migq0pk9sak2v/household/actions | 200 | — | — | false | 44 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/devices/cmx8edm4x002migq0pk9sak2v | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T03:01:50.068Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/ba26883c-f6de-43c1-84cf-a7908f216e67 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T03:01:51.316Z | false | 227 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 166 | pass | pass |
| PATCH /api/v1/me/calendars/connections/3002d93a-ad39-40b9-904a-092d5e212196 | 200 | — | 2026-12-04T03:01:51.316Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/3002d93a-ad39-40b9-904a-092d5e212196/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/3002d93a-ad39-40b9-904a-092d5e212196 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/lists/cmx8edhyh002figq0yod4zeu3/items/cmx8ediw3002higq0ed9z51ca | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/lists/cmx8edhyh002figq0yod4zeu3 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/notes/cmx8edjte002jigq0uojwsvo3 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0/reminders/cmx8edkqw002ligq05fsxch80 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8edeor002digq0o0xsvgh0 | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 59 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 89 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T02:05:00.417Z | false | 1070 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 38 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 144 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 154 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 611 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T03:02:03.204Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/dbfb2e3a-8167-46ea-979e-1509e55ebbf8 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T03:02:05.049Z | false | 28 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T03:02:05.049Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8ee0hl0032igq0cmssjb2c/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8ecjae001pigq0q3hwonzk | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-55768f15c2c07d3f34c7 | 200 | 1 | 2026-12-04T03:01:59.984Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8edwkw0004ig70gu4mnss7 | 200 | — | 2026-12-04T03:01:59.984Z | false | 28 | pass | pass |
| PATCH /api/v1/admin/users/cmx8edwkw0004ig70gu4mnss7 | 200 | — | 2026-12-04T03:01:59.984Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 76 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T03:01:19.216Z | false | 245 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 9 | 2026-12-04T03:00:00.262Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 35 | 2026-12-04T03:02:05.031Z | false | 27 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T03:02:08.061Z | false | 22 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 14 | 2026-12-04T03:02:08.074Z | false | 26 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8ecjae001pigq0q3hwonzk | 200 | 23 | 2026-12-04T03:02:08.114Z | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 38 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:02:08.657Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T03:02:10.479Z | false | 26 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8ee4oe0045igq0lvtywzmx | 200 | — | 2026-12-04T03:02:10.479Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx8ee4oe0045igq0lvtywzmx/results | 200 | 0 | 2026-12-04T03:02:10.479Z | false | 22 | pass | pass |
| GET /api/v1/me/experiments | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx8ee4oe0045igq0lvtywzmx/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/experiments | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/experiments/cmx8ee4oe0045igq0lvtywzmx/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/feedback | 201 | — | 2026-12-04T03:02:13.494Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/feature-flags | 200 | 38 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8ecjae001pigq0q3hwonzk&paired=true&online=true | 200 | 1 | 2026-12-04T03:02:14.090Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx8ee39t0040igq0gpqwma9w | 200 | — | 2026-12-04T03:02:14.090Z | false | 19 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T03:02:14.706Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8ee7xt004jigq02oq37z67 | 200 | — | 2026-12-04T03:02:14.706Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8ee39t0040igq0gpqwma9w | 200 | 1 | 2026-12-04T03:02:14.706Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8ee7xt004jigq02oq37z67 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T03:02:16.518Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T03:02:16.518Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/broadcasts | 200 | 1 | 2026-12-04T03:02:16.518Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8ee9c5004tigq00xeenpp7 | 204 | — | — | — | 23 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8edwl20005ig70o9a94ino | 200 | — | 2026-12-04T03:02:17.722Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T03:02:17.722Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8edwl20005ig70o9a94ino | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T03:02:13.494Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8edwl70007ig70ib7mvzaj | 200 | — | 2026-12-04T03:01:59.996Z | false | 24 | pass | pass |
| GET /api/v1/me/devices/cmx8ee39t0040igq0gpqwma9w/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8ee39t0040igq0gpqwma9w/log-consents | 201 | — | 2026-12-04T03:02:19.537Z | false | 27 | pass | pass |
| POST /api/v1/admin/devices/cmx8ee39t0040igq0gpqwma9w/log-requests | 202 | — | 2026-12-04T03:02:20.146Z | false | 22 | pass | pass |
| GET /api/v1/admin/devices/cmx8ee39t0040igq0gpqwma9w/log-requests | 200 | 1 | 2026-12-04T03:02:20.146Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/log-requests | 200 | 1 | 2026-12-04T03:02:20.146Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8ee39t0040igq0gpqwma9w/log-requests/cmx8eec4x005digq0t5azq84c/result | 200 | — | — | false | 19 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8ee39t0040igq0gpqwma9w/log-requests/cmx8eec4x005digq0t5azq84c | 200 | 1 | 2026-12-04T03:02:20.146Z | false | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmx8ee39t0040igq0gpqwma9w/log-consents/cmx8eebo00059igq05oa1foh2 | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 40 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 68 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 391 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T03:02:31.024Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx8eekj4005migq0b6zzu86e/status | 200 | — | 2026-12-04T03:02:31.024Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T03:02:31.024Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8eekj4005migq0b6zzu86e | 200 | — | 2026-12-04T03:02:31.024Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8eekj4005migq0b6zzu86e/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx8eekj4005migq0b6zzu86e/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmx8eekj4005migq0b6zzu86e/feed | 200 | 80 | 2026-12-04T03:02:33.484Z | false | 3238 | pass | pass |
| POST /api/v1/devices/cmx8eekj4005migq0b6zzu86e/events | 202 | — | — | — | 47 | pass | pass |
| POST /api/v1/devices/cmx8eekj4005migq0b6zzu86e/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T03:02:37.334Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8eekj4005migq0b6zzu86e/actions | 201 | — | 2026-12-04T03:02:37.939Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8eekj4005migq0b6zzu86e/actions | 200 | 1 | 2026-12-04T03:02:37.939Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx8eekj4005migq0b6zzu86e/actions/cmx8eepv6006gigq042qvk1vw/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8eekj4005migq0b6zzu86e/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 13 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/McAfxUucuWZe | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T03:02:39.754Z | false | 44 | pass | pass |
| DELETE /api/v1/me/devices/cmx8eekj4005migq0b6zzu86e | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 20 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 305 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 280 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 298 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 97 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T02:33:00.000Z | false | 1810 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 97 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 219 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 3628 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1026 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 427 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 201 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 233 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 46 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 55 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 362/362. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
