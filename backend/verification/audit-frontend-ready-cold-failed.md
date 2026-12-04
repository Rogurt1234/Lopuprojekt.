# Real backend endpoint audit (frontend-ready-clean)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 29 | — | — | 44 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 29 | — | — | 20 | pass | pass |
| GET /health/ready | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2463 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T12:11:00.000Z | true | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T12:11:00.000Z | true | 12 | pass | pass |
| GET /api/v1/weather?city=tallinn | 503 | — | — | — | 2425 | FAIL | FAIL |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 503 | — | — | — | 4 | FAIL | FAIL |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 8 | FAIL | FAIL |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 0 | — | true | 791 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T12:01:00.000Z | false | 262 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 44 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T12:11:00.000Z | false | 39 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 171 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | true | 2419 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 503 | — | — | — | 2416 | FAIL | FAIL |
| GET /api/v1/transport/departures?stopId=1627 | 503 | — | — | — | 1098 | FAIL | FAIL |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 122 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 373 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 320 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 29 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 29 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T12:11:00.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8y4do200hrigdk1b32pjhg | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T12:15:22.331Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T12:15:22.331Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T12:15:22.611Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8y5jw3002piglkbdx0gaq1 | 200 | — | 2026-12-04T12:15:22.611Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8y5job013qigdkuxco2dk8 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 516 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8y5m0c013tigdk8g0lhswp | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8y5m0c013tigdk8g0lhswp | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/stops | 503 | — | — | — | 7 | pass | FAIL |
| GET /api/v1/me/stops | 200 | 0 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-05 | true | 411 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T12:15:28.397Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T12:07:00.000Z | false | 27 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T12:15:29.611Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T12:15:29.611Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8y5pai013yigdkuhzhmpje | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T12:15:30.028Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T12:15:30.028Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 34 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T12:11:00.000Z | true | 68 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T11:07:07.348Z | false | 50 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 12 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 9 | 2026-12-04T09:28:54.000Z | false | 161 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 23 | 2026-12-04T00:00:00.000Z | false | 780 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | true | 2425 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T11:55:00.000Z | false | 12 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T11:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 34 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04 | true | 2545 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T11:34:07.000Z | true | 2534 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 2 | 2026-12-04T11:55:00.000Z | true | 89 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | — | true | 2420 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | true | 2417 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | true | 591 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | — | true | 2415 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | — | true | 2410 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | — | true | 279 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | — | true | 2428 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 9 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | — | true | 2424 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 0 | — | true | 2415 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | true | 2417 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | true | 2418 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T12:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 411 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1/0/0/0.png | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T12:16:02.270Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T12:16:02.270Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T12:16:02.270Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8y6ehp0165igdkzhdvw9s8 | 200 | — | 2026-12-04T12:16:02.270Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T12:16:03.527Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8y6fgn002riglkxbzpuldh/read | 200 | — | 2026-12-04T12:16:03.527Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T12:16:03.527Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 8 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T12:16:05.293Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8y6gtp016kigdk2abk1p9o | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:16:06.502Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T12:16:08.340Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T12:16:08.944Z | false | 43 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/9f69f4fc-9576-464e-a533-87797b7078a5 | 200 | 0 | 2026-12-04T12:16:08.934Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/062b27e3-1552-40d4-9075-ca548029d7e4 | 200 | — | 2026-12-04T12:16:08.340Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 27 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/9f69f4fc-9576-464e-a533-87797b7078a5/switch | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8y6hr9016ligdkwtf8fvc2/home | 200 | — | 2026-12-04T12:16:08.934Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8y6hr9016ligdkwtf8fvc2/home/actions | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8y6hr9016ligdkwtf8fvc2/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T12:16:14.359Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8y6hr9016ligdkwtf8fvc2/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8y6hr9016ligdkwtf8fvc2/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/9f69f4fc-9576-464e-a533-87797b7078a5 | 204 | — | — | — | 20 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T12:16:17.396Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T12:16:17.396Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx8y6q5v016yigdkeyk51cga | 200 | 0 | 2026-12-04T12:16:17.396Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmx8y6q5v016yigdkeyk51cga | 200 | — | 2026-12-04T12:16:17.396Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx8y6q5v016yigdkeyk51cga/space | 200 | — | 2026-12-04T12:16:17.396Z | false | 11 | pass | pass |
| GET /api/v1/households/cmx8y6q5v016yigdkeyk51cga/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/lists | 201 | — | 2026-12-04T12:16:21.638Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8y6q5v016yigdkeyk51cga/lists/cmx8y6tfp0171igdkpnptw1h0 | 200 | — | 2026-12-04T12:16:21.638Z | false | 40 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/lists/cmx8y6tfp0171igdkpnptw1h0/items | 201 | — | 2026-12-04T12:16:22.847Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmx8y6q5v016yigdkeyk51cga/lists/cmx8y6tfp0171igdkpnptw1h0/items/cmx8y6uda0173igdkd106o41l | 200 | — | 2026-12-04T12:16:22.847Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/notes | 201 | — | 2026-12-04T12:16:24.061Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8y6q5v016yigdkeyk51cga/notes/cmx8y6vb10175igdkujw4wm4b | 200 | — | 2026-12-04T12:16:24.061Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/reminders | 201 | — | 2026-12-04T12:16:25.268Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8y6q5v016yigdkeyk51cga/reminders/cmx8y6w8k0178igdktq4gdtbz | 200 | — | 2026-12-04T12:16:25.268Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8y6q5v016yigdkeyk51cga/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:16:27.082Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx8y6q5v016yigdkeyk51cga/devices/cmx8y6xmx0179igdk9suvghwe | 200 | — | 2026-12-04T12:16:17.396Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmx8y6xmx0179igdk9suvghwe/household | 200 | — | 2026-12-04T12:16:25.268Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8y6xmx0179igdk9suvghwe/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8y6xmx0179igdk9suvghwe/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/devices/cmx8y6xmx0179igdk9suvghwe | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T12:16:30.720Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/de1aae1a-e6cd-47c5-88af-e5d23dd961bc | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 502 | — | — | — | 13 | FAIL | FAIL · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| PATCH /api/v1/me/calendars/connections/missing | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/connections/missing/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 7 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/missing | 404 | — | — | — | 6 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/lists/cmx8y6tfp0171igdkpnptw1h0/items/cmx8y6uda0173igdkd106o41l | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/lists/cmx8y6tfp0171igdkpnptw1h0 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/notes/cmx8y6vb10175igdkujw4wm4b | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga/reminders/cmx8y6w8k0178igdktq4gdtbz | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8y6q5v016yigdkeyk51cga | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T21:45:00.000Z | false | 73 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 1 | 2026-12-05 | false | 58 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 1 | 2026-12-05 | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 1 | 2026-12-05 | false | 73 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-05T19:00:00.000Z | false | 84 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 11 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T12:16:42.823Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/fa36e332-fe4c-493d-80e6-2c3d185dd2d8 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T12:16:44.628Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T12:16:44.628Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8y7b6c017pigdk0ko39tu4/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8y5hl4013ligdk9byboora | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-7d23046cc2b687d3f1d2 | 200 | 1 | 2026-12-04T12:16:39.804Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8y77gc002siglk7yzey59u | 200 | — | 2026-12-04T12:16:39.804Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx8y77gc002siglk7yzey59u | 200 | — | 2026-12-04T12:16:39.804Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 25 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T12:15:41.062Z | false | 41 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 15 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T12:16:45.011Z | false | 20 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T12:16:47.659Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 1 | 2026-12-04T12:16:47.671Z | false | 23 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8y5hl4013ligdk9byboora | 200 | 23 | 2026-12-04T12:16:47.709Z | false | 28 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 28 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:16:48.258Z | — | 23 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T12:16:50.084Z | false | 23 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8y7fdv018uigdka26q1zzd | 200 | — | 2026-12-04T12:16:50.084Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx8y7fdv018uigdka26q1zzd/results | 200 | 0 | 2026-12-04T12:16:50.084Z | false | 24 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/experiments/cmx8y7fdv018uigdka26q1zzd/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/experiments/cmx8y7fdv018uigdka26q1zzd/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T12:16:51.925Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/releases?version=0.0.0-audit.probee1522c45f8a3eba5 | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/releases/cmx8y7h920191igdkcfbw8yan/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8y4do200hrigdk1b32pjhg/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/translations | 200 | 1 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8y4g3k00zyigdkg7r0f9k4/briefing/audio?lang=et | 200 | — | — | true | 97 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 22 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/narration | 200 | — | — | false | 42 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 3 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8y4g3k00zyigdkg7r0f9k4/coverage | 200 | 2 | 2026-12-03T17:09:08.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/coverage | 200 | 2 | 2026-12-03T17:09:08.000Z | false | 32 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8y4g2u00zmigdkk9j3xbk7/summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 38 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/story-summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 37 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T12:14:23.316Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T12:16:56.738Z | false | 18 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/analytics-settings | 200 | — | — | false | 27 | pass | pass |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/feedback | 201 | — | 2026-12-04T12:16:57.944Z | false | 14 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8y5hl4013ligdk9byboora&paired=true&online=true | 200 | 1 | 2026-12-04T12:16:58.547Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx8y7dz6018oigdk7su19ewi | 200 | — | 2026-12-04T12:16:58.547Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T12:16:59.155Z | false | 19 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8y7mdu019pigdk8cvm8ypl | 200 | — | 2026-12-04T12:16:59.155Z | false | 16 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8y7dz6018oigdk7su19ewi | 200 | 1 | 2026-12-04T12:16:59.155Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8y7mdu019pigdk8cvm8ypl | 204 | — | — | — | 56 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T12:17:00.966Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T12:17:00.966Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/broadcasts | 200 | 1 | 2026-12-04T12:17:00.966Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8y7ns601acigdkzxl6hffy | 204 | — | — | — | 15 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8y77gi002tiglk8yqutwlv | 200 | — | 2026-12-04T12:17:02.171Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T12:17:02.171Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8y77gi002tiglk8yqutwlv | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T12:16:57.944Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8y77gn002viglknry8o67n | 200 | — | 2026-12-04T12:16:39.816Z | false | 20 | pass | pass |
| GET /api/v1/me/devices/cmx8y7dz6018oigdk7su19ewi/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8y7dz6018oigdk7su19ewi/log-consents | 201 | — | 2026-12-04T12:17:03.975Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8y7dz6018oigdk7su19ewi/log-requests | 202 | — | 2026-12-04T12:17:04.582Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx8y7dz6018oigdk7su19ewi/log-requests | 200 | 1 | 2026-12-04T12:17:04.582Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/log-requests | 200 | 1 | 2026-12-04T12:17:04.582Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8y7dz6018oigdk7su19ewi/log-requests/cmx8y7qkm01awigdkmcd6my5g/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8y7dz6018oigdk7su19ewi/log-requests/cmx8y7qkm01awigdkmcd6my5g | 200 | 1 | 2026-12-04T12:17:04.582Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8y7dz6018oigdk7su19ewi/log-consents/cmx8y7q3q01asigdk2v9u9b21 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-05 | false | 29 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 30 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 18 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 13 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 66 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 1 | 2026-12-04T12:01:00.000Z | true | 57 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 404 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:17:15.443Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/status | 200 | — | 2026-12-04T12:17:15.443Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T12:17:15.443Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8y7yyb01b8igdkn9z21056 | 200 | — | 2026-12-04T12:17:15.443Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/feed | 200 | 80 | 2026-12-04T12:17:17.904Z | true | 5536 | pass | pass |
| POST /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/events | 202 | — | — | — | 50 | pass | pass |
| POST /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-04T12:17:24.042Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/actions | 201 | — | 2026-12-04T12:17:24.647Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/actions | 200 | 1 | 2026-12-04T12:17:24.647Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/actions/cmx8y861z01bhigdk2j0uxhr6/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8y7yyb01b8igdkn9z21056/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 9 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 10 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/c2I8ToRPA23w | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T12:17:26.455Z | false | 55 | pass | pass |
| DELETE /api/v1/me/devices/cmx8y7yyb01b8igdkn9z21056 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 329 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 287 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 318 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 123 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 20 | 2026-12-04T12:01:00.000Z | true | 433 | pass | pass |
| GET /api/v1/events/cmx8y4g2j00zhigdkdu41jcet/briefing?language=et | 200 | 5 | — | true | 83 | pass | pass |
| GET /api/v1/events/cmx8y4g2j00zhigdkdu41jcet/briefing?language=en | 200 | 5 | — | true | 89 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | true | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 781 | FAIL | FAIL |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 788 | FAIL | FAIL |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 787 | FAIL | FAIL |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 776 | FAIL | FAIL |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 788 | FAIL | FAIL |
| GET /api/v1/markets/heatmap?universe=baltic | 503 | — | — | — | 7917 | FAIL | FAIL |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | true | 4761 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 812 | FAIL | FAIL |
| GET /api/v1/markets/movers?universe=us | 200 | 2 | — | true | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | true | 115 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 782 | FAIL | FAIL |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 785 | FAIL | FAIL |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T21:00:01.000Z | false | 12 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T12:14:26.210Z | false | 15 | pass | pass · Replay strictly after Last-Event-ID 2 |

Passed 365/381. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
