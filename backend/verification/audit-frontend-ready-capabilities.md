# Real backend endpoint audit (frontend-ready-capabilities)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 218 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 169 | pass | pass |
| GET /health/ready | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2518 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T17:59:42.537Z | false | 31 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 10 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T17:37:57.000Z | true | 51 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T17:41:00.000Z | true | 37 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 19 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 45 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 56 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 27 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T17:37:57.000Z | false | 2096 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 258 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 352 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 15 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 383 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 270 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 203 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 127 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 420 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 335 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T17:41:00.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9a3zml00faig18o1l8tr6a | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T17:59:58.307Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T17:59:58.307Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T17:59:58.431Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9agpgg0001igqk24jvq0sn | 200 | — | 2026-12-04T17:59:58.431Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9agpcy0030ignk0rrr0if0 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 21 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 216 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 18 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9agrp3003uignk42ka0clq | 200 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9agrp3003uignk42ka0clq | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 2411 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 48 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T18:00:06.178Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T17:11:00.000Z | false | 30 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T18:00:07.383Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T18:00:07.383Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9agwd3003zignkovc3i18k | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T18:00:06.018Z | — | 19 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T18:00:06.018Z | false | 23 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 36 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T17:41:00.000Z | false | 94 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-04T11:07:07.348Z | false | 1014 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 2832 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2559 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 1830 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 114 | 2026-12-04T00:00:00.000Z | false | 2872 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 308 | 2026-12-04T17:12:34.000Z | false | 2707 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T16:55:00.000Z | false | 118 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T16:45:00.000Z | false | 77 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 108 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T18:00:00.000Z | true | 440 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T18:00:00.000Z | true | 408 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T17:36:54.000Z | false | 124 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 2271 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 509 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T17:50:00.000Z | false | 175 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T18:00:00.000Z | false | 187 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T20:00:00.000Z | false | 186 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 203 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T17:50:20.000Z | false | 257 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T15:14:19.125Z | true | 2414 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T18:00:00.000Z | true | 30 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 26 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T17:30:48.000Z | false | 2528 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T18:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796407200/0/0/0.png | 200 | — | — | — | 200 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T18:00:32.434Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T18:00:32.434Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T18:00:32.434Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9ahfoy004nignkiimyxl3l | 200 | — | 2026-12-04T18:00:32.434Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T18:00:33.715Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx9ahgoi0003igqkei2ml0c3/read | 200 | — | 2026-12-04T18:00:33.715Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T18:00:33.715Z | false | 37 | pass | pass · Replay strictly after Last-Event-ID 7927 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 38 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T18:00:35.457Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9ahi0x004qignks263uipb | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:00:36.664Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T18:00:38.497Z | false | 50 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T18:00:39.099Z | false | 42 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/6e7a1f9f-76ad-487f-b8b4-4006fa6d896b | 200 | 0 | 2026-12-04T18:00:39.089Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/aa32a1d1-2516-46cf-b9d4-706da34a9174 | 200 | — | 2026-12-04T18:00:38.497Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/6e7a1f9f-76ad-487f-b8b4-4006fa6d896b/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9ahiyg004rignkb520e73k/home | 200 | — | 2026-12-04T18:00:39.089Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9ahiyg004rignkb520e73k/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9ahiyg004rignkb520e73k/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T18:00:44.516Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9ahiyg004rignkb520e73k/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9ahiyg004rignkb520e73k/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/6e7a1f9f-76ad-487f-b8b4-4006fa6d896b | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T18:00:47.542Z | false | 24 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T18:00:47.542Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9ahrcm004vignkgua9xsvr | 200 | 0 | 2026-12-04T18:00:47.542Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9ahrcm004vignkgua9xsvr | 200 | — | 2026-12-04T18:00:47.542Z | false | 27 | pass | pass |
| GET /api/v1/households/cmx9ahrcm004vignkgua9xsvr/space | 200 | — | 2026-12-04T18:00:47.542Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9ahrcm004vignkgua9xsvr/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9ahrcm004vignkgua9xsvr/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9ahrcm004vignkgua9xsvr/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/lists | 201 | — | 2026-12-04T18:00:51.775Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9ahrcm004vignkgua9xsvr/lists/cmx9ahum7004yignkvg7stsu9 | 200 | — | 2026-12-04T18:00:51.775Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/lists/cmx9ahum7004yignkvg7stsu9/items | 201 | — | 2026-12-04T18:00:52.983Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9ahrcm004vignkgua9xsvr/lists/cmx9ahum7004yignkvg7stsu9/items/cmx9ahvjq0050ignkzya94azq | 200 | — | 2026-12-04T18:00:52.983Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/notes | 201 | — | 2026-12-04T18:00:54.192Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9ahrcm004vignkgua9xsvr/notes/cmx9ahwhb0052ignk1ys11a51 | 200 | — | 2026-12-04T18:00:54.192Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/reminders | 201 | — | 2026-12-04T18:00:55.403Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmx9ahrcm004vignkgua9xsvr/reminders/cmx9ahxez0055ignkx5oj00ca | 200 | — | 2026-12-04T18:00:55.403Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9ahrcm004vignkgua9xsvr/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 0 | — | — | — | 5 | FAIL | FAIL · fetch failed |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 174/176. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
