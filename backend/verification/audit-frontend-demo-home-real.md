# Real backend endpoint audit (frontend-demo-home-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 223 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 157 | pass | pass |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2520 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/demo/catalog | 404 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T20:58:22.504Z | false | 23 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T20:27:04.000Z | true | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T20:37:49.000Z | true | 25 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 41 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 52 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 124 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 31 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 32 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T20:27:04.000Z | false | 76 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 246 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 288 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 11 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 215 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 25 | — | false | 144 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 115 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 376 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 300 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 19 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 31 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T20:37:49.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9g988v005rig6gnai1giio | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T20:58:30.773Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T20:58:30.773Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T20:58:30.893Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9gub8t0001igwkku6rmx1y | 200 | — | 2026-12-04T20:58:30.893Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9gub5g006qig1c7iiozp2v | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9gudhb006sig1c2qcao421 | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9gudhb006sig1c2qcao421 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 339 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T20:58:36.816Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T20:32:30.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T20:58:38.019Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T20:58:38.019Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9gugqq006xig1c5swdgmnn | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T20:58:35.027Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T20:58:35.027Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T20:37:49.000Z | false | 73 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 52 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 39 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 695 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 49 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 118 | 2026-12-04T00:00:00.000Z | false | 99 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 302 | 2026-12-04T19:40:04.000Z | false | 252 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 44 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T19:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T19:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 182 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T20:45:00.000Z | true | 200 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T20:45:00.000Z | true | 226 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T20:18:41.000Z | false | 123 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 413 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T20:50:00.000Z | false | 159 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:50:00.000Z | false | 191 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T22:45:00.000Z | false | 208 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T20:48:23.000Z | false | 208 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T19:29:47.096Z | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T20:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 20 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:54:44.000Z | false | 86 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:50:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796417400/0/0/0.png | 200 | — | — | — | 178 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:58:42.476Z | — | 70 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T20:58:42.476Z | false | 47 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T20:58:42.476Z | — | 40 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9guk6k0078ig1ct7mxek2j | 200 | — | 2026-12-04T20:58:42.476Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T20:58:43.688Z | false | 52 | pass | pass |
| POST /api/v1/me/notifications/cmx9gul480003igwk5x1cyfud/read | 200 | — | 2026-12-04T20:58:43.688Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T20:58:43.688Z | false | 29 | pass | pass · Replay strictly after Last-Event-ID 9175 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:58:45.450Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9gumh5007big1ccv2v3ip1 | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:58:46.655Z | — | 29 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T20:58:48.505Z | false | 61 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T20:58:49.098Z | false | 41 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/f98d7972-2649-47a5-a905-cfc16ce1aa40 | 200 | 0 | 2026-12-04T20:58:49.088Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/8dca2644-8689-4d17-98f5-adba57072b3a | 200 | — | 2026-12-04T20:58:48.505Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/f98d7972-2649-47a5-a905-cfc16ce1aa40/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9gunen007cig1c7cn6hkhn/home | 200 | — | 2026-12-04T20:58:49.088Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9gunen007cig1c7cn6hkhn/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9gunen007cig1c7cn6hkhn/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T20:58:54.507Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9gunen007cig1c7cn6hkhn/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9gunen007cig1c7cn6hkhn/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/f98d7972-2649-47a5-a905-cfc16ce1aa40 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T20:58:57.540Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T20:58:57.540Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9guvsz007gig1cpv48vp2k | 200 | 0 | 2026-12-04T20:58:57.540Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx9guvsz007gig1cpv48vp2k | 200 | — | 2026-12-04T20:58:57.540Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx9guvsz007gig1cpv48vp2k/space | 200 | — | 2026-12-04T20:58:57.540Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9guvsz007gig1cpv48vp2k/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/transfer | 400 | — | — | — | 88 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/lists | 201 | — | 2026-12-04T20:59:01.773Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9guvsz007gig1cpv48vp2k/lists/cmx9guz2k007uig1c1qllcxb3 | 200 | — | 2026-12-04T20:59:01.773Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/lists/cmx9guz2k007uig1c1qllcxb3/items | 201 | — | 2026-12-04T20:59:02.983Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9guvsz007gig1cpv48vp2k/lists/cmx9guz2k007uig1c1qllcxb3/items/cmx9gv006007wig1ci3wfv58a | 200 | — | 2026-12-04T20:59:02.983Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/notes | 201 | — | 2026-12-04T20:59:04.192Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9guvsz007gig1cpv48vp2k/notes/cmx9gv0xr007yig1c4pw1o3on | 200 | — | 2026-12-04T20:59:04.192Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/reminders | 201 | — | 2026-12-04T20:59:05.411Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9guvsz007gig1cpv48vp2k/reminders/cmx9gv1vn0081ig1c2zqy80qz | 200 | — | 2026-12-04T20:59:05.411Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9guvsz007gig1cpv48vp2k/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:59:07.220Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9guvsz007gig1cpv48vp2k/devices/cmx9gv39w0082ig1c1x6c5cjs | 200 | — | 2026-12-04T20:58:57.540Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9gv39w0082ig1c1x6c5cjs/household | 200 | — | 2026-12-04T20:59:05.411Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9gv39w0082ig1c1x6c5cjs/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9gv39w0082ig1c1x6c5cjs/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/devices/cmx9gv39w0082ig1c1x6c5cjs | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T20:59:10.860Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/b8e20566-71a0-4d1e-9cb1-d3349aa6cf57 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T20:59:13.128Z | false | 1326 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 234 | pass | pass |
| PATCH /api/v1/me/calendars/connections/93a77232-070e-4b46-910b-f34a0c575f93 | 200 | — | 2026-12-04T20:59:13.128Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/93a77232-070e-4b46-910b-f34a0c575f93/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/93a77232-070e-4b46-910b-f34a0c575f93 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/lists/cmx9guz2k007uig1c1qllcxb3/items/cmx9gv006007wig1ci3wfv58a | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/lists/cmx9guz2k007uig1c1qllcxb3 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/notes/cmx9gv0xr007yig1c4pw1o3on | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k/reminders/cmx9gv1vn0081ig1c2zqy80qz | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9guvsz007gig1cpv48vp2k | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 87 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 84 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 78 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 78 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 133 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T20:05:01.197Z | false | 1065 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T20:59:24.903Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/e1c84243-7840-4316-8ef4-842b1e1a99b8 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T20:59:26.722Z | false | 23 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T20:59:26.722Z | false | 7 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9gvibm008mig1cjrs1530r/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9gu928006mig1cdhccho84 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-70daf60f01a7e2429936 | 200 | 1 | 2026-12-04T20:59:21.892Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx9gvelg0004igwk5rv6zmww | 200 | — | 2026-12-04T20:59:21.892Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx9gvelg0004igwk5rv6zmww | 200 | — | 2026-12-04T20:59:21.892Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 81 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T20:58:42.022Z | false | 452 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T20:56:02.131Z | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T20:59:25.025Z | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T20:59:29.742Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 46 | 2026-12-04T20:59:29.756Z | false | 35 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9gu928006mig1cdhccho84 | 200 | 23 | 2026-12-04T20:59:29.798Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:59:30.341Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T20:59:32.159Z | false | 25 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9gvmim009rig1cys82y5q9 | 200 | — | 2026-12-04T20:59:32.159Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx9gvmim009rig1cys82y5q9/results | 200 | 0 | 2026-12-04T20:59:32.159Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx9gvmim009rig1cys82y5q9/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/experiments/cmx9gvmim009rig1cys82y5q9/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T20:59:33.998Z | false | 26 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/releases?version=0.0.0-audit.probe578acc367b603ec6 | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/releases/cmx9gvodt009yig1cd3oy2jts/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9fo3zq0054ig04yzd600wu/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/translations | 200 | 1 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9cchky005aigskghzfs8r4/briefing/audio?lang=et | 200 | — | — | false | 84 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 64 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/narration | 200 | — | — | false | 82 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9gr6bz0013ig1c6wrnpva3/coverage | 200 | 2 | 2026-12-04T20:19:52.000Z | false | 28 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/coverage | 200 | 2 | 2026-12-04T20:19:52.000Z | false | 32 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 4 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 38 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 38 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T20:42:00.182Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T20:46:49.347Z | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-04T20:46:49.378Z | false | 29 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T20:59:38.818Z | false | 34 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/analytics-settings | 200 | — | — | false | 32 | pass | pass |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/feedback | 201 | — | 2026-12-04T20:59:40.046Z | false | 43 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/feature-flags | 200 | 49 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9gu928006mig1cdhccho84&paired=true&online=true | 200 | 1 | 2026-12-04T20:59:40.620Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9gvl44009mig1cdmr86p5c | 200 | — | 2026-12-04T20:59:40.620Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T20:59:41.228Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9gvtik00anig1csjfd8dos | 200 | — | 2026-12-04T20:59:41.228Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9gvl44009mig1cdmr86p5c | 200 | 1 | 2026-12-04T20:59:41.228Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9gvtik00anig1csjfd8dos | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T20:59:43.045Z | false | 26 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T20:59:43.045Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/broadcasts | 200 | 1 | 2026-12-04T20:59:43.045Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9gvux000axig1cfxmghy8i | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9gvell0005igwkr7q9xuoe | 200 | — | 2026-12-04T20:59:44.246Z | false | 22 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T20:59:44.246Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9gvell0005igwkr7q9xuoe | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T20:59:40.046Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9gvelq0007igwkwg6nfa96 | 200 | — | 2026-12-04T20:59:21.903Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx9gvl44009mig1cdmr86p5c/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9gvl44009mig1cdmr86p5c/log-consents | 201 | — | 2026-12-04T20:59:46.061Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9gvl44009mig1cdmr86p5c/log-requests | 202 | — | 2026-12-04T20:59:46.675Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9gvl44009mig1cdmr86p5c/log-requests | 200 | 1 | 2026-12-04T20:59:46.675Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/log-requests | 200 | 1 | 2026-12-04T20:59:46.675Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9gvl44009mig1cdmr86p5c/log-requests/cmx9gvxpv00biig1c5erzw3i1/result | 200 | — | — | false | 22 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9gvl44009mig1cdmr86p5c/log-requests/cmx9gvxpv00biig1c5erzw3i1 | 200 | 1 | 2026-12-04T20:59:46.675Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx9gvl44009mig1cdmr86p5c/log-consents/cmx9gvx8s00beig1c2p1tox3o | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 37 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 60 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 14 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 77 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 352 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:59:57.526Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx9gw63a00btig1ch1humiay/status | 200 | — | 2026-12-04T20:59:57.526Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T20:59:57.526Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9gw63a00btig1ch1humiay | 200 | — | 2026-12-04T20:59:57.526Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx9gw63a00btig1ch1humiay/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9gw63a00btig1ch1humiay/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx9gw63a00btig1ch1humiay/feed | 503 | — | — | — | 8067 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 341/343. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
