# Real backend endpoint audit (phase1-flags-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 30 | — | — | 139 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 30 | — | — | 75 | pass | pass |
| GET /health/ready | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 2227 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T00:06:25.000Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T00:14:54.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T00:06:25.000Z | false | 958 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 219 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 374 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 367 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 239 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 93 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 119 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 410 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 348 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 27 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 31 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T00:14:54.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx88j8c80023ig502xs0ardd | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T00:27:55.504Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T00:27:55.504Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T00:27:55.565Z | false | 12 | pass | pass |
| PATCH /api/v1/me/notifications/cmx88vrjg0001ig38vpis89mb | 200 | — | 2026-12-04T00:27:55.565Z | — | 204 | pass | pass |
| DELETE /api/v1/me/alerts/cmx88vrhs002eigp4f86jbr4b | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 18 | pass | pass |
| PUT /api/v1/me/portfolio/cmx88vtu0002gigp472zag0to | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx88vtu0002gigp472zag0to | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1636 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T00:28:02.611Z | — | 15 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T00:13:24.000Z | false | 36 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T00:28:03.806Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T00:28:03.806Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx88vxwe002uigp4w8kp0u1i | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T00:28:00.147Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T00:28:00.147Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 25 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T00:14:54.000Z | false | 83 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 809 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 1765 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1089 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 15 | 2026-12-03T22:45:20.000Z | false | 1444 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 41 | 2026-12-04T00:00:00.000Z | false | 1278 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 166 | 2026-12-03T19:20:58.000Z | false | 2576 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T23:55:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T23:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 108 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T00:15:00.000Z | true | 566 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T00:15:00.000Z | true | 396 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-04T00:13:24.000Z | false | 117 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 17 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 547 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T00:20:00.000Z | false | 351 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:20:00.000Z | false | 252 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T02:15:00.000Z | false | 180 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 748 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T00:18:04.000Z | false | 191 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 2225 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T00:00:00.000Z | true | 26 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T23:56:00.000Z | false | 2190 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796343600/0/0/0.png | 200 | — | — | — | 189 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:28:21.882Z | — | 19 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T00:28:21.882Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T00:28:21.882Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx88wbui0038igp4y2rl1o81 | 200 | — | 2026-12-04T00:28:21.882Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T00:28:23.142Z | false | 12 | pass | pass |
| POST /api/v1/me/notifications/cmx88wcti0003ig38pvvzgofh/read | 200 | — | 2026-12-04T00:28:23.142Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T00:28:23.142Z | false | 29 | pass | pass · Replay strictly after Last-Event-ID 5479 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:28:24.902Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx88we6e003aigp4r1konerz | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:28:26.106Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T00:28:27.956Z | false | 49 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T00:28:28.544Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/2b948e59-c9e4-415d-9361-1bfc5ede6116 | 200 | 0 | 2026-12-04T00:28:28.536Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/3aaeede6-4a77-4c3f-9462-8e0feadd2637 | 200 | — | 2026-12-04T00:28:27.956Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/2b948e59-c9e4-415d-9361-1bfc5ede6116/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 28 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx88wf3u003cigp4ws52ork4/home | 200 | — | 2026-12-04T00:28:28.536Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx88wf3u003cigp4ws52ork4/home/actions | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx88wf3u003cigp4ws52ork4/automations/audit-missing/override | 404 | — | — | — | 12 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T00:28:33.987Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx88wf3u003cigp4ws52ork4/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx88wf3u003cigp4ws52ork4/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/2b948e59-c9e4-415d-9361-1bfc5ede6116 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T00:28:37.009Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T00:28:37.009Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx88wnip003higp478liqh1c | 200 | 0 | 2026-12-04T00:28:37.009Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx88wnip003higp478liqh1c | 200 | — | 2026-12-04T00:28:37.009Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx88wnip003higp478liqh1c/space | 200 | — | 2026-12-04T00:28:37.009Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx88wnip003higp478liqh1c/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/lists | 201 | — | 2026-12-04T00:28:41.246Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx88wnip003higp478liqh1c/lists/cmx88wqsd003kigp4t4zu8oxc | 200 | — | 2026-12-04T00:28:41.246Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/lists/cmx88wqsd003kigp4t4zu8oxc/items | 201 | — | 2026-12-04T00:28:42.456Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx88wnip003higp478liqh1c/lists/cmx88wqsd003kigp4t4zu8oxc/items/cmx88wrpz003migp4mjk8820x | 200 | — | 2026-12-04T00:28:42.456Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/notes | 201 | — | 2026-12-04T00:28:43.662Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx88wnip003higp478liqh1c/notes/cmx88wsni003oigp4cmhf99y4 | 200 | — | 2026-12-04T00:28:43.662Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/reminders | 201 | — | 2026-12-04T00:28:44.876Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx88wnip003higp478liqh1c/reminders/cmx88wtl8003qigp4t91oj660 | 200 | — | 2026-12-04T00:28:44.876Z | false | 37 | pass | pass |
| POST /api/v1/households/cmx88wnip003higp478liqh1c/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:28:46.680Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx88wnip003higp478liqh1c/devices/cmx88wuzc003sigp41j0nmwhs | 200 | — | 2026-12-04T00:28:37.009Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx88wuzc003sigp41j0nmwhs/household | 200 | — | 2026-12-04T00:28:44.876Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx88wuzc003sigp41j0nmwhs/agenda | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx88wuzc003sigp41j0nmwhs/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/devices/cmx88wuzc003sigp41j0nmwhs | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T00:28:50.312Z | false | 39 | pass | pass |
| DELETE /api/v1/me/parcels/302586da-eadb-40d8-ad69-97a944fd8dd0 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T00:28:51.619Z | false | 406 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 279 | pass | pass |
| PATCH /api/v1/me/calendars/connections/7de070d8-a643-4a71-9fe9-0eddd397b04d | 200 | — | 2026-12-04T00:28:51.619Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/7de070d8-a643-4a71-9fe9-0eddd397b04d/events | 503 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 7 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/7de070d8-a643-4a71-9fe9-0eddd397b04d | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/lists/cmx88wqsd003kigp4t4zu8oxc/items/cmx88wrpz003migp4mjk8820x | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/lists/cmx88wqsd003kigp4t4zu8oxc | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/notes/cmx88wsni003oigp4cmhf99y4 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c/reminders/cmx88wtl8003qigp4t91oj660 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx88wnip003higp478liqh1c | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 84 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 58 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 77 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 129 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T00:05:01.109Z | false | 1599 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 7 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 36 | — | false | 7 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx88vpf3002bigp4lyl8wj34 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-810b56c2b88b5f9a63bd | 200 | 1 | 2026-12-04T00:29:01.006Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx88x61a0004ig38p2ci4yzn | 200 | — | 2026-12-04T00:29:01.006Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx88x61a0004ig38p2ci4yzn | 200 | — | 2026-12-04T00:29:01.006Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 120 | pass | pass |
| GET /api/v1/admin/job-catalog | 200 | 30 | 2026-12-04T00:29:01.052Z | false | 23 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T00:29:02.754Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 3 | 2026-12-04T00:29:02.767Z | false | 25 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx88vpf3002bigp4lyl8wj34 | 200 | 14 | 2026-12-04T00:29:02.804Z | false | 27 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 25 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:29:03.355Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx88x7uj004yigp4b7ijteoi/feature-flags | 200 | 36 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx88x7uj004yigp4b7ijteoi/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx88vpf3002bigp4lyl8wj34&paired=true&online=true | 200 | 1 | 2026-12-04T00:29:05.170Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx88x7uj004yigp4b7ijteoi | 200 | — | 2026-12-04T00:29:05.170Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T00:29:05.781Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx88x9px0057igp4iflskzt0 | 200 | — | 2026-12-04T00:29:05.781Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx88x7uj004yigp4b7ijteoi | 200 | 1 | 2026-12-04T00:29:05.781Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx88x9px0057igp4iflskzt0 | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T00:29:07.596Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T00:29:07.596Z | false | 28 | pass | pass |
| GET /api/v1/devices/cmx88x7uj004yigp4b7ijteoi/broadcasts | 200 | 1 | 2026-12-04T00:29:07.596Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx88xb4b005higp4ca705bfm | 204 | — | — | — | 21 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx88x66h0005ig388zvat3kj | 200 | — | 2026-12-04T00:29:08.806Z | false | 31 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T00:29:08.806Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx88x66h0005ig388zvat3kj | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 1 | 2026-12-04T00:29:01.199Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx88x66n0007ig38gxcun01m | 200 | — | 2026-12-04T00:29:01.199Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx88x7uj004yigp4b7ijteoi/log-consents | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/devices/cmx88x7uj004yigp4b7ijteoi/log-consents | 201 | — | 2026-12-04T00:29:10.613Z | false | 19 | pass | pass |
| POST /api/v1/admin/devices/cmx88x7uj004yigp4b7ijteoi/log-requests | 202 | — | 2026-12-04T00:29:11.226Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx88x7uj004yigp4b7ijteoi/log-requests | 200 | 1 | 2026-12-04T00:29:11.226Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx88x7uj004yigp4b7ijteoi/log-requests | 200 | 1 | 2026-12-04T00:29:11.226Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx88x7uj004yigp4b7ijteoi/log-requests/cmx88xdx60062igp40z873ibj/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx88x7uj004yigp4b7ijteoi/log-requests/cmx88xdx60062igp40z873ibj | 200 | 1 | 2026-12-04T00:29:11.226Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx88x7uj004yigp4b7ijteoi/log-consents/cmx88xdg4005yigp4ut92ka9l | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 27 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 43 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 13 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 94 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 402 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:29:22.093Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx88xmb1006digp48of5w4fy/status | 200 | — | 2026-12-04T00:29:22.093Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T00:29:22.093Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx88xmb1006digp48of5w4fy | 200 | — | 2026-12-04T00:29:22.093Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx88xmb1006digp48of5w4fy/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx88xmb1006digp48of5w4fy/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx88xmb1006digp48of5w4fy/feed | 200 | 80 | 2026-12-04T00:29:24.545Z | false | 3042 | pass | pass |
| POST /api/v1/devices/cmx88xmb1006digp48of5w4fy/events | 202 | — | — | — | 79 | pass | pass |
| POST /api/v1/devices/cmx88xmb1006digp48of5w4fy/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T00:29:28.199Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx88xmb1006digp48of5w4fy/actions | 201 | — | 2026-12-04T00:29:28.803Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx88xmb1006digp48of5w4fy/actions | 200 | 1 | 2026-12-04T00:29:28.803Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx88xmb1006digp48of5w4fy/actions/cmx88xrhf0076igp499dw563f/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx88xmb1006digp48of5w4fy/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 14 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/djpCJw0F5wTL | 302 | — | — | — | 27 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T00:29:30.618Z | false | 52 | pass | pass |
| DELETE /api/v1/me/devices/cmx88xmb1006digp48of5w4fy | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 306 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 301 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 320 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 101 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 98 | 2026-12-04T00:06:25.000Z | false | 1899 | pass | pass |
| GET /api/v1/events/cmx7xd3lh001aig4cudnpp126/briefing?language=et | 200 | 4 | — | false | 91 | pass | pass |
| GET /api/v1/events/cmx7xd3lh001aig4cudnpp126/briefing?language=en | 200 | 4 | — | false | 88 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 193 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 208 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1501 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 974 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 423 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 241 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 23 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 47 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 329/329. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
