# Real backend endpoint audit (phase1-quality-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 31 | — | — | 116 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 31 | — | — | 82 | pass | pass |
| GET /health/ready | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2536 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T00:06:25.000Z | false | 35 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T00:22:43.000Z | false | 36 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 22 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 51 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T00:06:25.000Z | false | 988 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 249 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 403 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 13 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 246 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 94 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 134 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 402 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 336 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 26 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 62 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T00:22:43.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx895lkf0023ig1g5t1jj1qp | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T00:41:19.889Z | — | 24 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T00:41:19.889Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T00:41:19.956Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx89d07o0001ign0opgrdmfr | 200 | — | 2026-12-04T00:41:19.956Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alerts/cmx89d05t003rigkcyet53h0f | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 20 | pass | pass |
| PUT /api/v1/me/portfolio/cmx89d2i8003uigkcylgcfgcc | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx89d2i8003uigkcylgcfgcc | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1194 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T00:41:26.567Z | — | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T00:15:33.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T00:41:27.779Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T00:41:27.779Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx89d68z003zigkc066b0dx1 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T00:41:25.016Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T00:41:25.016Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 16 | pass | pass |
| GET /live | 200 | — | — | — | 4 | pass | pass |
| GET /ready | 200 | — | — | — | 51 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T00:22:43.000Z | false | 90 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 859 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 47 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1109 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T22:45:20.000Z | false | 1139 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 41 | 2026-12-04T00:00:00.000Z | false | 60 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 166 | 2026-12-03T19:20:58.000Z | false | 2708 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T23:55:00.000Z | false | 143 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T23:45:00.000Z | false | 662 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 199 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 56 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T00:15:00.000Z | true | 336 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T00:15:00.000Z | true | 235 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-04T00:13:24.000Z | false | 154 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 16 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 11 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 550 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 15 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T00:30:00.000Z | false | 331 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:40:00.000Z | false | 212 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T02:30:00.000Z | false | 205 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T00:31:31.000Z | false | 638 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T00:00:00.000Z | true | 29 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 20 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T23:56:00.000Z | false | 1909 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796344800/0/0/0.png | 200 | — | — | — | 169 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:41:40.614Z | — | 16 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T00:41:40.614Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T00:41:40.614Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx89dg5h004digkcdq6mdj4i | 200 | — | 2026-12-04T00:41:40.614Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T00:41:41.883Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx89dh4r0003ign010t6q5da/read | 200 | — | 2026-12-04T00:41:41.883Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T00:41:41.883Z | false | 26 | pass | pass · Replay strictly after Last-Event-ID 5520 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 144 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:41:43.640Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx89dihj004figkcfc4c7wyn | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:41:44.849Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T00:41:46.685Z | false | 44 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T00:41:47.282Z | false | 28 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/40b1b68f-1a50-44a5-87b1-3b7b5289ebc5 | 200 | 0 | 2026-12-04T00:41:47.275Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/e3692636-5e30-40f0-83a7-72a4e5f6a8e9 | 200 | — | 2026-12-04T00:41:46.685Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/40b1b68f-1a50-44a5-87b1-3b7b5289ebc5/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx89djf5004gigkcw0kx858o/home | 200 | — | 2026-12-04T00:41:47.275Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx89djf5004gigkcw0kx858o/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx89djf5004gigkcw0kx858o/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T00:41:52.729Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx89djf5004gigkcw0kx858o/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx89djf5004gigkcw0kx858o/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/40b1b68f-1a50-44a5-87b1-3b7b5289ebc5 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T00:41:55.768Z | false | 22 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T00:41:55.768Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx89drug004ligkcs2anza2g | 200 | 0 | 2026-12-04T00:41:55.768Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx89drug004ligkcs2anza2g | 200 | — | 2026-12-04T00:41:55.768Z | false | 35 | pass | pass |
| GET /api/v1/households/cmx89drug004ligkcs2anza2g/space | 200 | — | 2026-12-04T00:41:55.768Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx89drug004ligkcs2anza2g/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/lists | 201 | — | 2026-12-04T00:42:00.002Z | false | 142 | pass | pass |
| PATCH /api/v1/households/cmx89drug004ligkcs2anza2g/lists/cmx89dv41004nigkcg99nxet2 | 200 | — | 2026-12-04T00:42:00.002Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/lists/cmx89dv41004nigkcg99nxet2/items | 201 | — | 2026-12-04T00:42:01.209Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx89drug004ligkcs2anza2g/lists/cmx89dv41004nigkcg99nxet2/items/cmx89dw1l004zigkck2fzvh15 | 200 | — | 2026-12-04T00:42:01.209Z | false | 24 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/notes | 201 | — | 2026-12-04T00:42:02.421Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx89drug004ligkcs2anza2g/notes/cmx89dwz80051igkcwa2x6asa | 200 | — | 2026-12-04T00:42:02.421Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/reminders | 201 | — | 2026-12-04T00:42:03.635Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx89drug004ligkcs2anza2g/reminders/cmx89dxwz0053igkcn649diai | 200 | — | 2026-12-04T00:42:03.635Z | false | 36 | pass | pass |
| POST /api/v1/households/cmx89drug004ligkcs2anza2g/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:42:05.456Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmx89drug004ligkcs2anza2g/devices/cmx89dzbk0055igkccpf34k7j | 200 | — | 2026-12-04T00:41:55.768Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx89dzbk0055igkccpf34k7j/household | 200 | — | 2026-12-04T00:42:03.635Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx89dzbk0055igkccpf34k7j/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx89dzbk0055igkccpf34k7j/household/actions | 200 | — | — | false | 40 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/devices/cmx89dzbk0055igkccpf34k7j | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T00:42:09.090Z | false | 77 | pass | pass |
| DELETE /api/v1/me/parcels/8ca41c4c-4019-4dbf-acf9-0de893d11587 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T00:42:10.385Z | false | 364 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 263 | pass | pass |
| PATCH /api/v1/me/calendars/connections/3d89ea57-77d0-428b-8773-1dd68a7f9866 | 200 | — | 2026-12-04T00:42:10.385Z | false | 54 | pass | pass |
| POST /api/v1/me/calendars/connections/3d89ea57-77d0-428b-8773-1dd68a7f9866/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/3d89ea57-77d0-428b-8773-1dd68a7f9866 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/lists/cmx89dv41004nigkcg99nxet2/items/cmx89dw1l004zigkck2fzvh15 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/lists/cmx89dv41004nigkcg99nxet2 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/notes/cmx89dwz80051igkcwa2x6asa | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g/reminders/cmx89dxwz0053igkcn649diai | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx89drug004ligkcs2anza2g | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 49 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 100 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T00:05:01.109Z | false | 1174 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 36 | — | false | 5 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx89cy36003pigkcv4kh5cdt | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-d4a91c1088f016e4b1f9 | 200 | 1 | 2026-12-04T00:42:19.149Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/users/cmx89e9vx0004ign0ar32t694 | 200 | — | 2026-12-04T00:42:19.149Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx89e9vx0004ign0ar32t694 | 200 | — | 2026-12-04T00:42:19.149Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 104 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | — | false | 203 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T00:39:18.357Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 31 | 2026-12-04T00:42:20.024Z | false | 23 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T00:42:21.566Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 4 | 2026-12-04T00:42:21.579Z | false | 22 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx89cy36003pigkcv4kh5cdt | 200 | 17 | 2026-12-04T00:42:21.611Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 18 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:42:22.166Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx89ec7p0068igkc3iazu1ae/feature-flags | 200 | 36 | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmx89ec7p0068igkc3iazu1ae/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx89cy36003pigkcv4kh5cdt&paired=true&online=true | 200 | 1 | 2026-12-04T00:42:23.984Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx89ec7p0068igkc3iazu1ae | 200 | — | 2026-12-04T00:42:23.984Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T00:42:24.608Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx89ee3k006gigkczscysl4v | 200 | — | 2026-12-04T00:42:24.608Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx89ec7p0068igkc3iazu1ae | 200 | 1 | 2026-12-04T00:42:24.608Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx89ee3k006gigkczscysl4v | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T00:42:26.426Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T00:42:26.426Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx89ec7p0068igkc3iazu1ae/broadcasts | 200 | 1 | 2026-12-04T00:42:26.426Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx89efi1006rigkcmcpphslg | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx89e9w40005ign08fnxbufe | 200 | — | 2026-12-04T00:42:27.642Z | false | 24 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T00:42:27.642Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx89e9w40005ign08fnxbufe | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 1 | 2026-12-04T00:42:19.161Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx89e9w80007ign0xdtgxlff | 200 | — | 2026-12-04T00:42:19.161Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx89ec7p0068igkc3iazu1ae/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx89ec7p0068igkc3iazu1ae/log-consents | 201 | — | 2026-12-04T00:42:29.445Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx89ec7p0068igkc3iazu1ae/log-requests | 202 | — | 2026-12-04T00:42:30.065Z | false | 30 | pass | pass |
| GET /api/v1/admin/devices/cmx89ec7p0068igkc3iazu1ae/log-requests | 200 | 1 | 2026-12-04T00:42:30.065Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx89ec7p0068igkc3iazu1ae/log-requests | 200 | 1 | 2026-12-04T00:42:30.065Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx89ec7p0068igkc3iazu1ae/log-requests/cmx89eib5007digkc7dg3jhef/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx89ec7p0068igkc3iazu1ae/log-requests/cmx89eib5007digkc7dg3jhef | 200 | 1 | 2026-12-04T00:42:30.065Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx89ec7p0068igkc3iazu1ae/log-consents/cmx89ehtx0077igkc1tzcyrjy | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 30 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 47 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 80 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 43 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 414 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:42:40.934Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx89eqp2007oigkcr7kerusm/status | 200 | — | 2026-12-04T00:42:40.934Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T00:42:40.934Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx89eqp2007oigkcr7kerusm | 200 | — | 2026-12-04T00:42:40.934Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx89eqp2007oigkcr7kerusm/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx89eqp2007oigkcr7kerusm/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx89eqp2007oigkcr7kerusm/feed | 200 | 80 | 2026-12-04T00:42:43.394Z | false | 2997 | pass | pass |
| POST /api/v1/devices/cmx89eqp2007oigkcr7kerusm/events | 202 | — | — | — | 49 | pass | pass |
| POST /api/v1/devices/cmx89eqp2007oigkcr7kerusm/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T00:42:46.990Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx89eqp2007oigkcr7kerusm/actions | 201 | — | 2026-12-04T00:42:47.592Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx89eqp2007oigkcr7kerusm/actions | 200 | 1 | 2026-12-04T00:42:47.592Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx89eqp2007oigkcr7kerusm/actions/cmx89evtz008higkc4n60umi2/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx89eqp2007oigkcr7kerusm/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 13 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/wu_YVphLVJmn | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T00:42:49.398Z | false | 45 | pass | pass |
| DELETE /api/v1/me/devices/cmx89eqp2007oigkcr7kerusm | 204 | — | — | — | 39 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 312 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 302 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 312 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 108 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 99 | 2026-12-04T00:06:25.000Z | false | 2106 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 93 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 97 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 192 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 218 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1510 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 503 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 420 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 248 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 25 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 53 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 332/332. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
