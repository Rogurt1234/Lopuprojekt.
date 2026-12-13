# Real backend endpoint audit (phase2-smarter-content)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 190 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 149 | pass | pass |
| GET /health/ready | 200 | — | — | — | 45 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2546 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T11:10:00.000Z | true | 26 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T11:13:00.000Z | true | 55 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 47 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 65 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 83 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T11:10:00.000Z | false | 1051 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 293 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T09:28:52.000Z | false | 394 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 17 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 513 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 290 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 29 | — | false | 169 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 138 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 420 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 369 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 26 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 35 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T11:13:00.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8vz22x003wigq4qlb8i5tp | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T11:27:24.950Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T11:27:24.950Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T11:27:25.022Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8wfvj20001ig6oryotk5cq | 200 | — | 2026-12-04T11:27:25.022Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8wfvh1004kigcc6onu5cxi | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 27 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8wfxt8004migcck6yhbkjm | 200 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8wfxt8004migcck6yhbkjm | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1102 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T11:27:31.524Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T11:11:00.000Z | false | 28 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T11:27:32.735Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T11:27:32.735Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8wg1hb004qigcc6rn3smzr | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T11:14:30.068Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T11:14:30.068Z | false | 20 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 16 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 39 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T11:13:00.000Z | false | 134 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 15 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T09:18:08.230Z | false | 1150 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 1892 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2539 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1214 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 100 | 2026-12-04T00:00:00.000Z | false | 1904 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 284 | 2026-12-04T10:57:03.000Z | false | 2627 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 31 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T10:55:00.000Z | false | 131 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T10:45:00.000Z | false | 85 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 112 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T11:15:00.000Z | true | 345 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T11:15:00.000Z | true | 734 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 7 | 2026-12-04T11:13:00.000Z | false | 120 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 58 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 499 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T11:20:00.000Z | false | 288 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T11:20:00.000Z | false | 270 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T13:15:00.000Z | false | 178 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 216 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T11:17:42.000Z | false | 976 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T10:24:57.272Z | true | 2420 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 16 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T11:00:00.000Z | true | 44 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 39 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T10:49:15.000Z | false | 2372 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T11:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796383200/0/0/0.png | 200 | — | — | — | 180 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T11:27:54.193Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T11:27:54.193Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T11:27:54.193Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8wgi1d0058igcckup0q066 | 200 | — | 2026-12-04T11:27:54.193Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T11:27:55.467Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmx8wgj0q0003ig6o8g5ojlmz/read | 200 | — | 2026-12-04T11:27:55.467Z | — | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T11:27:55.467Z | false | 25 | pass | pass · Replay strictly after Last-Event-ID 6599 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T11:27:57.234Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8wgkdu005aigccfufvvh6u | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:27:58.438Z | — | 33 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T11:28:00.280Z | false | 43 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T11:28:00.882Z | false | 36 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/9a99b4ee-8fb5-4127-9711-973b813e5e32 | 200 | 0 | 2026-12-04T11:28:00.872Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/64c6791c-2218-4008-bdcf-e6d2dddb903c | 200 | — | 2026-12-04T11:28:00.280Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/9a99b4ee-8fb5-4127-9711-973b813e5e32/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8wglb9005bigcctuqt4uox/home | 200 | — | 2026-12-04T11:28:00.872Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8wglb9005bigcctuqt4uox/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8wglb9005bigcctuqt4uox/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T11:28:06.318Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8wglb9005bigcctuqt4uox/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8wglb9005bigcctuqt4uox/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/9a99b4ee-8fb5-4127-9711-973b813e5e32 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T11:28:09.353Z | false | 15 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T11:28:09.353Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8wgtqh005digcc0v8qll0d | 200 | 0 | 2026-12-04T11:28:09.353Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8wgtqh005digcc0v8qll0d | 200 | — | 2026-12-04T11:28:09.353Z | false | 25 | pass | pass |
| GET /api/v1/households/cmx8wgtqh005digcc0v8qll0d/space | 200 | — | 2026-12-04T11:28:09.353Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8wgtqh005digcc0v8qll0d/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/lists | 201 | — | 2026-12-04T11:28:13.594Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8wgtqh005digcc0v8qll0d/lists/cmx8wgx09005figcc9rp5yifd | 200 | — | 2026-12-04T11:28:13.594Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/lists/cmx8wgx09005figcc9rp5yifd/items | 201 | — | 2026-12-04T11:28:14.802Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8wgtqh005digcc0v8qll0d/lists/cmx8wgx09005figcc9rp5yifd/items/cmx8wgxxu005higccac213mlj | 200 | — | 2026-12-04T11:28:14.802Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/notes | 201 | — | 2026-12-04T11:28:16.016Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8wgtqh005digcc0v8qll0d/notes/cmx8wgyvj005jigcc66ug7ssx | 200 | — | 2026-12-04T11:28:16.016Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/reminders | 201 | — | 2026-12-04T11:28:17.233Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8wgtqh005digcc0v8qll0d/reminders/cmx8wgztd005ligcc1jtu8p43 | 200 | — | 2026-12-04T11:28:17.233Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8wgtqh005digcc0v8qll0d/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:28:19.051Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx8wgtqh005digcc0v8qll0d/devices/cmx8wh17v005migccmaka93m0 | 200 | — | 2026-12-04T11:28:09.353Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx8wh17v005migccmaka93m0/household | 200 | — | 2026-12-04T11:28:17.233Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8wh17v005migccmaka93m0/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8wh17v005migccmaka93m0/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/devices/cmx8wh17v005migccmaka93m0 | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T11:28:22.697Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/1adce1c5-93ba-48f7-8122-d41d94c77b4f | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T11:28:24.004Z | false | 371 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 254 | pass | pass |
| PATCH /api/v1/me/calendars/connections/958a016c-f13d-4dc2-bdeb-06de69ad584c | 200 | — | 2026-12-04T11:28:24.004Z | false | 36 | pass | pass |
| POST /api/v1/me/calendars/connections/958a016c-f13d-4dc2-bdeb-06de69ad584c/events | 503 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/958a016c-f13d-4dc2-bdeb-06de69ad584c | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/lists/cmx8wgx09005figcc9rp5yifd/items/cmx8wgxxu005higccac213mlj | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/lists/cmx8wgx09005figcc9rp5yifd | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/notes/cmx8wgyvj005jigcc66ug7ssx | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d/reminders/cmx8wgztd005ligcc1jtu8p43 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8wgtqh005digcc0v8qll0d | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 64 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 91 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 64 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 117 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T11:05:01.949Z | false | 1294 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 20 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 13 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 69 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 51 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T11:28:36.009Z | false | 27 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/f3af5b7f-9bb6-441a-954d-349e73d49bbd | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T11:28:37.830Z | false | 23 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T11:28:37.830Z | false | 9 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8whfpi0062igcc95i7itlp/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8wftf9004iigccowuyvc80 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-d121aa1383c714f27300 | 200 | 1 | 2026-12-04T11:28:32.981Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx8whbyt0004ig6ohxc2fymx | 200 | — | 2026-12-04T11:28:32.981Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx8whbyt0004ig6ohxc2fymx | 200 | — | 2026-12-04T11:28:32.981Z | false | 31 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 105 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T11:27:51.577Z | false | 414 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T11:14:13.109Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T11:14:30.068Z | false | 27 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T11:28:40.855Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 30 | 2026-12-04T11:28:40.868Z | false | 28 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8wftf9004iigccowuyvc80 | 200 | 23 | 2026-12-04T11:28:40.909Z | false | 28 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 23 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:28:41.455Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T11:28:43.282Z | false | 29 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8whjwy0075igccuyu19ta3 | 200 | — | 2026-12-04T11:28:43.282Z | false | 31 | pass | pass |
| GET /api/v1/admin/experiments/cmx8whjwy0075igccuyu19ta3/results | 200 | 0 | 2026-12-04T11:28:43.282Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/me/experiments/cmx8whjwy0075igccuyu19ta3/events | 202 | — | — | false | 16 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8whii70070igccdfdu3w3o/experiments | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/experiments/cmx8whjwy0075igccuyu19ta3/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 30 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T11:28:45.154Z | false | 30 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8whii70070igccdfdu3w3o/releases?version=0.0.0-audit.probe8abadc3a773eec03 | 200 | 0 | — | false | 41 | pass | pass |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/releases/cmx8whlsc007cigccbbeflmj4/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8vz0mu0030igq4pz2y1aau/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/translations | 200 | 1 | — | false | 27 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8toinm00f2ig4wy52sa3cn/briefing/audio?lang=et | 200 | — | — | false | 143 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/narration | 200 | — | — | false | 47 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8vz46b004aigq4xxbntvky/coverage | 200 | 2 | 2026-12-04T10:28:34.000Z | false | 66 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/coverage | 200 | 2 | 2026-12-04T10:28:34.000Z | false | 58 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx8ul0cv0037igs4xnayd7rf/summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 66 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/story-summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 51 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T11:14:13.893Z | false | 19 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T10:38:12.820Z | false | 18 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 4 | 2026-12-04T10:38:12.873Z | false | 33 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T11:28:52.004Z | false | 26 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx8whii70070igccdfdu3w3o/analytics-settings | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/feedback | 201 | — | 2026-12-04T11:28:53.215Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8whii70070igccdfdu3w3o/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8wftf9004iigccowuyvc80&paired=true&online=true | 200 | 1 | 2026-12-04T11:28:53.818Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx8whii70070igccdfdu3w3o | 200 | — | 2026-12-04T11:28:53.818Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T11:28:54.427Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8whsij007zigccxeu74y1p | 200 | — | 2026-12-04T11:28:54.427Z | false | 19 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8whii70070igccdfdu3w3o | 200 | 1 | 2026-12-04T11:28:54.427Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8whsij007zigccxeu74y1p | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T11:28:56.248Z | false | 23 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T11:28:56.248Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8whii70070igccdfdu3w3o/broadcasts | 200 | 1 | 2026-12-04T11:28:56.248Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8whtx30089igcc82zwprjv | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8whbz00005ig6ol1w6ajd9 | 200 | — | 2026-12-04T11:28:57.461Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T11:28:57.461Z | false | 24 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8whbz00005ig6ol1w6ajd9 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T11:28:53.215Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8whbz90007ig6ovl6tczhj | 200 | — | 2026-12-04T11:28:32.997Z | false | 30 | pass | pass |
| GET /api/v1/me/devices/cmx8whii70070igccdfdu3w3o/log-consents | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/devices/cmx8whii70070igccdfdu3w3o/log-consents | 201 | — | 2026-12-04T11:28:59.269Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx8whii70070igccdfdu3w3o/log-requests | 202 | — | 2026-12-04T11:28:59.887Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx8whii70070igccdfdu3w3o/log-requests | 200 | 1 | 2026-12-04T11:28:59.887Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx8whii70070igccdfdu3w3o/log-requests | 200 | 1 | 2026-12-04T11:28:59.887Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8whii70070igccdfdu3w3o/log-requests/cmx8whwq7008tigccjzk6kn34/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8whii70070igccdfdu3w3o/log-requests/cmx8whwq7008tigccjzk6kn34 | 200 | 1 | 2026-12-04T11:28:59.887Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx8whii70070igccdfdu3w3o/log-consents/cmx8whw91008pigccou8bi8qm | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 32 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 65 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 11 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 84 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 468 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 276 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:29:10.780Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8wi54s0092igcca3koivjx/status | 200 | — | 2026-12-04T11:29:10.780Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T11:29:10.780Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8wi54s0092igcca3koivjx | 200 | — | 2026-12-04T11:29:10.780Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8wi54s0092igcca3koivjx/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8wi54s0092igcca3koivjx/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx8wi54s0092igcca3koivjx/feed | 200 | 80 | 2026-12-04T11:29:13.249Z | true | 2988 | pass | pass |
| POST /api/v1/devices/cmx8wi54s0092igcca3koivjx/events | 202 | — | — | — | 48 | pass | pass |
| POST /api/v1/devices/cmx8wi54s0092igcca3koivjx/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T11:29:16.843Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8wi54s0092igcca3koivjx/actions | 201 | — | 2026-12-04T11:29:17.447Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8wi54s0092igcca3koivjx/actions | 200 | 1 | 2026-12-04T11:29:17.447Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8wi54s0092igcca3koivjx/actions/cmx8wia9z009sigccno2vyv3j/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8wi54s0092igcca3koivjx/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/sCmAg2J7mfT8 | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T11:29:19.262Z | false | 56 | pass | pass |
| DELETE /api/v1/me/devices/cmx8wi54s0092igcca3koivjx | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 338 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 302 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 319 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 146 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T11:11:00.000Z | false | 2116 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=et | 200 | 5 | — | false | 105 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=en | 200 | 5 | — | false | 107 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 221 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1463 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 299 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 240 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 49 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 70 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 382/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
