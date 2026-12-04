# Real backend endpoint audit (phase2-classifiers-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 194 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 120 | pass | pass |
| GET /health/ready | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 208 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T09:55:00.000Z | false | 15 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T10:28:34.000Z | false | 26 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 16 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T10:30:10.000Z | false | 780 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 215 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T09:28:52.000Z | false | 300 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 10 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 238 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 309 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 574 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 367 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 330 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 71 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 89 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T10:28:34.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8ukyjc002tigs40jw6pn3w | 204 | — | — | — | 36 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T10:36:56.260Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T10:36:56.260Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T10:36:56.308Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8umyk40001igu0z106gvmr | 200 | — | 2026-12-04T10:36:56.308Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8umyis000jigjs581350oc | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 10 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8un0us000ligjs8ejo1ru3 | 200 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8un0us000ligjs8ejo1ru3 | 204 | — | — | — | 659 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 906 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T10:37:02.702Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T10:30:10.000Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T10:37:03.904Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T10:37:03.904Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8un4f4000pigjsj1q6sf4u | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T10:37:00.405Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T10:37:00.405Z | false | 20 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 32 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T10:30:10.000Z | false | 77 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T09:18:08.230Z | false | 51 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 40 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2507 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1033 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 93 | 2026-12-04T00:00:00.000Z | false | 77 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 284 | 2026-12-04T10:18:22.000Z | false | 237 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T09:55:00.000Z | false | 114 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T09:45:00.000Z | false | 81 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 98 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T10:30:00.000Z | true | 129 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T10:30:00.000Z | true | 142 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 8 | 2026-12-04T10:00:00.000Z | false | 100 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 2418 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 452 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T10:20:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T10:30:00.000Z | false | 184 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T12:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T10:23:39.000Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T10:24:57.272Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T10:00:00.000Z | true | 25 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 21 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T09:29:49.000Z | false | 1900 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T10:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796380200/0/0/0.png | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T10:37:14.491Z | — | 18 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T10:37:14.491Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T10:37:14.491Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8uncl70011igjs6cdi6l36 | 200 | — | 2026-12-04T10:37:14.491Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T10:37:15.755Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx8undkb0003igu0m397ngky/read | 200 | — | 2026-12-04T10:37:15.755Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T10:37:15.755Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 6536 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T10:37:17.526Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8unexh0013igjsup1owa8s | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:37:18.735Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T10:37:20.586Z | false | 63 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T10:37:21.175Z | false | 43 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/05bdec51-2c32-4b0c-972e-54299e6eb6eb | 200 | 0 | 2026-12-04T10:37:21.165Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/4d009cac-a65c-457f-b1d7-86f8f22bd572 | 200 | — | 2026-12-04T10:37:20.586Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/05bdec51-2c32-4b0c-972e-54299e6eb6eb/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8unfv20014igjsjaz8zbcj/home | 200 | — | 2026-12-04T10:37:21.165Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8unfv20014igjsjaz8zbcj/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8unfv20014igjsjaz8zbcj/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T10:37:26.603Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8unfv20014igjsjaz8zbcj/home-commands/claim | 200 | — | — | false | 172 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8unfv20014igjsjaz8zbcj/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/05bdec51-2c32-4b0c-972e-54299e6eb6eb | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T10:37:29.639Z | false | 28 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T10:37:29.639Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8uno9y0016igjsgtucmrbg | 200 | 0 | 2026-12-04T10:37:29.639Z | false | 10 | pass | pass |
| PATCH /api/v1/households/cmx8uno9y0016igjsgtucmrbg | 200 | — | 2026-12-04T10:37:29.639Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx8uno9y0016igjsgtucmrbg/space | 200 | — | 2026-12-04T10:37:29.639Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx8uno9y0016igjsgtucmrbg/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/lists | 201 | — | 2026-12-04T10:37:33.886Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8uno9y0016igjsgtucmrbg/lists/cmx8unrjy0018igjs38enwfdq | 200 | — | 2026-12-04T10:37:33.886Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/lists/cmx8unrjy0018igjs38enwfdq/items | 201 | — | 2026-12-04T10:37:35.097Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8uno9y0016igjsgtucmrbg/lists/cmx8unrjy0018igjs38enwfdq/items/cmx8unshl001aigjsu69dt8oz | 200 | — | 2026-12-04T10:37:35.097Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/notes | 201 | — | 2026-12-04T10:37:36.304Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8uno9y0016igjsgtucmrbg/notes/cmx8untf4001cigjslv7mtt2u | 200 | — | 2026-12-04T10:37:36.304Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/reminders | 201 | — | 2026-12-04T10:37:37.522Z | false | 40 | pass | pass |
| PATCH /api/v1/households/cmx8uno9y0016igjsgtucmrbg/reminders/cmx8unucy001eigjsc33ne7m8 | 200 | — | 2026-12-04T10:37:37.522Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8uno9y0016igjsgtucmrbg/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:37:39.329Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx8uno9y0016igjsgtucmrbg/devices/cmx8unvr5001figjsbew8cfmc | 200 | — | 2026-12-04T10:37:29.639Z | false | 44 | pass | pass |
| GET /api/v1/devices/cmx8unvr5001figjsbew8cfmc/household | 200 | — | 2026-12-04T10:37:37.522Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8unvr5001figjsbew8cfmc/agenda | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx8unvr5001figjsbew8cfmc/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/devices/cmx8unvr5001figjsbew8cfmc | 204 | — | — | — | 51 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T10:37:42.971Z | false | 39 | pass | pass |
| DELETE /api/v1/me/parcels/3c0512db-a2a6-46dc-973f-43ecfa3e6e63 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T10:37:44.203Z | false | 233 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 176 | pass | pass |
| PATCH /api/v1/me/calendars/connections/04b8de73-c9af-492d-8e7d-1102f8cb53f5 | 200 | — | 2026-12-04T10:37:44.203Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/04b8de73-c9af-492d-8e7d-1102f8cb53f5/events | 503 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/04b8de73-c9af-492d-8e7d-1102f8cb53f5 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/lists/cmx8unrjy0018igjs38enwfdq/items/cmx8unshl001aigjsu69dt8oz | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/lists/cmx8unrjy0018igjs38enwfdq | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/notes/cmx8untf4001cigjslv7mtt2u | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg/reminders/cmx8unucy001eigjsc33ne7m8 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8uno9y0016igjsgtucmrbg | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 64 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 68 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 63 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 107 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T10:05:00.694Z | false | 1296 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 11 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T10:37:56.200Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/295fb233-c6c4-4517-a7e5-d6f9e85167ed | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T10:37:58.009Z | false | 16 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T10:37:58.009Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8uoa61001vigjs2w3xu23x/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8umwfq000higjs87fcw9ax | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-525095d9259818a0ef67 | 200 | 1 | 2026-12-04T10:37:53.187Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/users/cmx8uo6g30004igu06qkss1pb | 200 | — | 2026-12-04T10:37:53.187Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx8uo6g30004igu06qkss1pb | 200 | — | 2026-12-04T10:37:53.187Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 93 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T10:37:16.413Z | false | 448 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T10:35:13.639Z | false | 18 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T10:38:00.237Z | false | 125 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T10:38:01.537Z | false | 534 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 28 | 2026-12-04T10:38:01.563Z | false | 41 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8umwfq000higjs87fcw9ax | 200 | 23 | 2026-12-04T10:38:01.769Z | false | 180 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 41 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 32 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:38:01.849Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T10:38:03.657Z | false | 24 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8uoeix002yigjs6sl6e664 | 200 | — | 2026-12-04T10:38:03.657Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx8uoeix002yigjs6sl6e664/results | 200 | 0 | 2026-12-04T10:38:03.657Z | false | 29 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx8uoeix002yigjs6sl6e664/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/experiments/cmx8uoeix002yigjs6sl6e664/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T10:38:05.505Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/releases?version=0.0.0-audit.probe9c2b63d5cc633282 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/releases/cmx8uogeh0035igjskkt8m70m/seen | 404 | — | — | — | 13 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8ukyjc002tigs40jw6pn3w/translation?language=et | 200 | — | — | false | 13 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/translations | 200 | 1 | — | false | 33 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8toinm00f2ig4wy52sa3cn/briefing/audio?lang=et | 200 | — | — | false | 166 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/narration | 200 | — | — | false | 56 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 6 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8ul0d40038igs4cf33spca/coverage | 200 | 4 | 2026-12-04T08:54:10.000Z | false | 112 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/coverage | 200 | 4 | 2026-12-04T08:54:10.000Z | false | 59 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 7 | pass | pass |
| GET /api/v1/news/stories/cmx8ul0cv0037igs4xnayd7rf/summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 66 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/story-summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 55 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T10:35:15.303Z | false | 19 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T10:34:52.102Z | false | 30 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 2 | 2026-12-04T10:34:52.135Z | false | 25 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T10:38:12.787Z | false | 26 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/analytics-settings | 200 | — | — | false | 33 | pass | pass |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/analytics/events | 202 | — | — | false | 24 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/feedback | 201 | — | 2026-12-04T10:38:14.039Z | false | 69 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/feature-flags | 200 | 49 | — | false | 69 | pass | pass |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/heartbeat | 200 | 0 | — | — | 40 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8umwfq000higjs87fcw9ax&paired=true&online=true | 200 | 1 | 2026-12-04T10:38:14.623Z | false | 34 | pass | pass |
| GET /api/v1/admin/devices/cmx8uod4o002tigjs3vs0wdzj | 200 | — | 2026-12-04T10:38:14.623Z | false | 24 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T10:38:15.224Z | false | 31 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8uong7003sigjs6saon5j7 | 200 | — | 2026-12-04T10:38:15.224Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8uod4o002tigjs3vs0wdzj | 200 | 1 | 2026-12-04T10:38:15.224Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8uong7003sigjs6saon5j7 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T10:38:17.047Z | false | 34 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T10:38:17.047Z | false | 27 | pass | pass |
| GET /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/broadcasts | 200 | 1 | 2026-12-04T10:38:17.047Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8uoouu0042igjsvozkml5o | 204 | — | — | — | 21 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8uo6ga0005igu0v05bpt5d | 200 | — | 2026-12-04T10:38:18.263Z | false | 40 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T10:38:18.263Z | false | 27 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8uo6ga0005igu0v05bpt5d | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T10:38:14.039Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8uo6gf0007igu0bxs8mwfb | 200 | — | 2026-12-04T10:37:53.200Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx8uod4o002tigjs3vs0wdzj/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8uod4o002tigjs3vs0wdzj/log-consents | 201 | — | 2026-12-04T10:38:20.083Z | false | 35 | pass | pass |
| POST /api/v1/admin/devices/cmx8uod4o002tigjs3vs0wdzj/log-requests | 202 | — | 2026-12-04T10:38:20.693Z | false | 35 | pass | pass |
| GET /api/v1/admin/devices/cmx8uod4o002tigjs3vs0wdzj/log-requests | 200 | 1 | 2026-12-04T10:38:20.693Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/log-requests | 200 | 1 | 2026-12-04T10:38:20.693Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8uod4o002tigjs3vs0wdzj/log-requests/cmx8uoro4004migjsmqdzeshf/result | 200 | — | — | false | 22 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8uod4o002tigjs3vs0wdzj/log-requests/cmx8uoro4004migjsmqdzeshf | 200 | 1 | 2026-12-04T10:38:20.693Z | false | 19 | pass | pass |
| DELETE /api/v1/me/devices/cmx8uod4o002tigjs3vs0wdzj/log-consents/cmx8uor76004iigjsr87pksu1 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 43 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 65 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 6 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 17 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 51 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 83 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 426 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 11 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T10:38:31.570Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8up029004vigjsttqtr9zt/status | 200 | — | 2026-12-04T10:38:31.570Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T10:38:31.570Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8up029004vigjsttqtr9zt | 200 | — | 2026-12-04T10:38:31.570Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx8up029004vigjsttqtr9zt/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8up029004vigjsttqtr9zt/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx8up029004vigjsttqtr9zt/feed | 200 | 80 | 2026-12-04T10:38:34.023Z | false | 3124 | pass | pass |
| POST /api/v1/devices/cmx8up029004vigjsttqtr9zt/events | 202 | — | — | — | 53 | pass | pass |
| POST /api/v1/devices/cmx8up029004vigjsttqtr9zt/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T10:38:37.757Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8up029004vigjsttqtr9zt/actions | 201 | — | 2026-12-04T10:38:38.360Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8up029004vigjsttqtr9zt/actions | 200 | 1 | 2026-12-04T10:38:38.360Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8up029004vigjsttqtr9zt/actions/cmx8up5av005nigjsbo6zaeck/ack | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/devices/cmx8up029004vigjsttqtr9zt/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 9 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/q6XY7OQm4ncg | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T10:38:40.170Z | false | 55 | pass | pass |
| DELETE /api/v1/me/devices/cmx8up029004vigjsttqtr9zt | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 340 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 331 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 136 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T10:26:46.000Z | false | 2638 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=et | 200 | 5 | — | false | 162 | pass | pass |
| GET /api/v1/events/cmx87vvea00b2ighohwzoy271/briefing?language=en | 200 | 5 | — | false | 158 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 239 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 309 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 32 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1556 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1037 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 274 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 31 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 287 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 54 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 62 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 382/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
