# Real backend endpoint audit (frontend-ready-phase1-fresh)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 12 | — | — | 74 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 12 | — | — | 24 | pass | pass |
| GET /health/ready | 200 | — | — | — | 45 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2539 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T20:01:55.336Z | false | 31 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T19:28:59.000Z | true | 21 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T19:48:39.000Z | true | 14 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | true | 2378 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 67 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 260 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 503 | — | — | — | 783 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 0 | — | true | 808 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 6 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T19:28:59.000Z | false | 51 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 72 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T17:47:05.000Z | false | 55 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 2 | 2026-12-04 | true | 812 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | true | 1003 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 803 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 259 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 122 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 435 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 307 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 39 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T19:48:39.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx9efhjd00sfigssfhctasr7 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T20:02:15.599Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T20:02:15.599Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T20:02:15.786Z | false | 11 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9etyzu0001ig1soerhbmod | 200 | — | 2026-12-04T20:02:15.786Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9etyun004kigjsqczd21rf | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | true | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9eu170004migjsdxg6vpde | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9eu170004migjsdxg6vpde | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-10 | true | 254 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T20:02:21.687Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T19:46:00.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T20:02:22.901Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T20:02:22.901Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9eu4hh004qigjsgm96sexx | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 22 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 38 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T19:48:39.000Z | false | 71 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 0 | — | false | 2430 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | false | 2218 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | false | 2423 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 15 | 2026-12-04T17:14:47.000Z | false | 116 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 0 | — | false | 2426 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 0 | — | true | 2591 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 39 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 44 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 34 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 133 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | true | 62 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T18:55:00.000Z | false | 198 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T18:45:00.000Z | false | 85 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 105 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 234 | pass | pass |
| GET /api/v1/countries/FI | 200 | 3 | 2026-12-04T20:00:00.000Z | true | 673 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T20:00:00.000Z | true | 445 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T19:30:00.000Z | false | 124 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | — | true | 382 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 1070 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T19:50:00.000Z | false | 220 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | — | true | 417 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T22:00:00.000Z | false | 207 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | — | true | 584 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 10 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | — | true | 336 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 0 | — | true | 323 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | true | 341 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | true | 847 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T20:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | — | true | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1/0/0/0.png | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:02:42.904Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T20:02:42.904Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T20:02:42.904Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9eujx3006ligjsqqhmzxe1 | 200 | — | 2026-12-04T20:02:42.904Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T20:02:44.176Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx9eukwg0003ig1s4xetgpyp/read | 200 | — | 2026-12-04T20:02:44.176Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T20:02:44.176Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 326 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:02:45.937Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9eum9d006nigjspcn0ch9l | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:02:47.163Z | — | 41 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 33 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T20:02:49.020Z | false | 55 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T20:02:49.608Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/cf9e2560-0182-43ad-88c9-e24c867bb3d0 | 200 | 0 | 2026-12-04T20:02:49.600Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/9d97eebd-daf8-47e7-91cf-d6ac20071d97 | 200 | — | 2026-12-04T20:02:49.020Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/cf9e2560-0182-43ad-88c9-e24c867bb3d0/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9eun7f006oigjsafz50bkn/home | 200 | — | 2026-12-04T20:02:49.600Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9eun7f006oigjsafz50bkn/home/actions | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9eun7f006oigjsafz50bkn/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T20:02:55.047Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9eun7f006oigjsafz50bkn/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9eun7f006oigjsafz50bkn/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/cf9e2560-0182-43ad-88c9-e24c867bb3d0 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T20:02:58.079Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T20:02:58.079Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9euvmn006qigjsyt9iatli | 200 | 0 | 2026-12-04T20:02:58.079Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9euvmn006qigjsyt9iatli | 200 | — | 2026-12-04T20:02:58.079Z | false | 34 | pass | pass |
| GET /api/v1/households/cmx9euvmn006qigjsyt9iatli/space | 200 | — | 2026-12-04T20:02:58.079Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9euvmn006qigjsyt9iatli/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/invites | 503 | — | — | — | 9 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/lists | 201 | — | 2026-12-04T20:03:02.318Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9euvmn006qigjsyt9iatli/lists/cmx9euywd006sigjs0fy7ephq | 200 | — | 2026-12-04T20:03:02.318Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/lists/cmx9euywd006sigjs0fy7ephq/items | 201 | — | 2026-12-04T20:03:03.533Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9euvmn006qigjsyt9iatli/lists/cmx9euywd006sigjs0fy7ephq/items/cmx9euzu4006uigjswm6k4nwr | 200 | — | 2026-12-04T20:03:03.533Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/notes | 201 | — | 2026-12-04T20:03:04.748Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9euvmn006qigjsyt9iatli/notes/cmx9ev0rv006wigjsuwdlk97v | 200 | — | 2026-12-04T20:03:04.748Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/reminders | 201 | — | 2026-12-04T20:03:05.965Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmx9euvmn006qigjsyt9iatli/reminders/cmx9ev1po006yigjsqqaxtyh9 | 200 | — | 2026-12-04T20:03:05.965Z | false | 40 | pass | pass |
| POST /api/v1/households/cmx9euvmn006qigjsyt9iatli/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:03:07.777Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9euvmn006qigjsyt9iatli/devices/cmx9ev340006zigjs8h23zm0i | 200 | — | 2026-12-04T20:02:58.079Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmx9ev340006zigjs8h23zm0i/household | 200 | — | 2026-12-04T20:03:05.965Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9ev340006zigjs8h23zm0i/agenda | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx9ev340006zigjs8h23zm0i/household/actions | 200 | — | — | false | 44 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/devices/cmx9ev340006zigjs8h23zm0i | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T20:03:11.428Z | false | 36 | pass | pass |
| DELETE /api/v1/me/parcels/048b0672-59b0-47e8-a7f6-0481b92d7290 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 502 | — | — | — | 8 | pass | FAIL · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. Unexpected server error: CALENDAR_PROVIDER_UNAVAILABLE. |
| PATCH /api/v1/me/calendars/connections/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/connections/missing/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/missing | 404 | — | — | — | 5 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/lists/cmx9euywd006sigjs0fy7ephq/items/cmx9euzu4006uigjswm6k4nwr | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/lists/cmx9euywd006sigjs0fy7ephq | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/notes/cmx9ev0rv006wigjsuwdlk97v | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli/reminders/cmx9ev1po006yigjsqqaxtyh9 | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx9euvmn006qigjsyt9iatli | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T21:45:00.000Z | false | 86 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 1 | 2026-12-05 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 1 | 2026-12-05 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 1 | 2026-12-05 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-05T19:00:00.000Z | false | 130 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 40 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T20:03:23.546Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/e0281e16-6050-4b56-ae4f-4d64765b9080 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T20:03:25.354Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T20:03:25.354Z | false | 7 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9evgoa007bigjs72g8cb7i/label | 200 | — | — | false | 17 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9etwsg004iigjs4u2rrn4r | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-85ebcd802185302ff633 | 200 | 1 | 2026-12-04T20:03:20.523Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx9evcy30004ig1sckbci2mi | 200 | — | 2026-12-04T20:03:20.523Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx9evcy30004ig1sckbci2mi | 200 | — | 2026-12-04T20:03:20.523Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 29 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T20:02:42.124Z | false | 47 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | — | false | 15 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T20:03:28.387Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 1 | 2026-12-04T20:03:28.399Z | false | 23 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9etwsg004iigjs4u2rrn4r | 200 | 23 | 2026-12-04T20:03:28.432Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:03:28.988Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T20:03:30.815Z | false | 25 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9evkvz008eigjsczjkxilm | 200 | — | 2026-12-04T20:03:30.815Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9evkvz008eigjsczjkxilm/results | 200 | 0 | 2026-12-04T20:03:30.815Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx9evkvz008eigjsczjkxilm/events | 202 | — | — | false | 17 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9evjh70089igjst2nectd0/experiments | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/experiments/cmx9evkvz008eigjsczjkxilm/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T20:03:32.664Z | false | 29 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9evjh70089igjst2nectd0/releases?version=0.0.0-audit.probea9c0da177f367448 | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/releases/cmx9evmrj008ligjsy74hsxqe/seen | 404 | — | — | — | 14 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9eff4e00fbigssi3vg8kx9/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/translations | 200 | 1 | — | false | 29 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9efkqh01xjigssgle2cawq/briefing/audio?lang=et | 200 | — | — | false | 42 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 40 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/narration | 200 | — | — | false | 46 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9efkqh01xjigssgle2cawq/coverage | 200 | 2 | 2026-12-03T07:15:29.000Z | false | 27 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/coverage | 200 | 2 | 2026-12-03T07:15:29.000Z | false | 32 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9efkq201xaigssbfhi3xq9/summary | 200 | 3 | 2026-12-04T10:50:31.000Z | false | 41 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/story-summary | 200 | 3 | 2026-12-04T10:50:31.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T19:50:53.164Z | false | 17 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | — | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T20:03:37.486Z | false | 16 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9evjh70089igjst2nectd0/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/feedback | 201 | — | 2026-12-04T20:03:38.694Z | false | 17 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9evjh70089igjst2nectd0/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9etwsg004iigjs4u2rrn4r&paired=true&online=true | 200 | 1 | 2026-12-04T20:03:39.293Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9evjh70089igjst2nectd0 | 200 | — | 2026-12-04T20:03:39.293Z | false | 21 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T20:03:39.907Z | false | 23 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9evrwi0098igjsib4f0ny5 | 200 | — | 2026-12-04T20:03:39.907Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9evjh70089igjst2nectd0 | 200 | 1 | 2026-12-04T20:03:39.907Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9evrwi0098igjsib4f0ny5 | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T20:03:41.731Z | false | 29 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T20:03:41.731Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9evjh70089igjst2nectd0/broadcasts | 200 | 1 | 2026-12-04T20:03:41.731Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9evtb7009iigjsundsroam | 204 | — | — | — | 17 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9evcy80005ig1slzq0srat | 200 | — | 2026-12-04T20:03:42.946Z | false | 34 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T20:03:42.946Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9evcy80005ig1slzq0srat | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T20:03:38.694Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9evcyd0007ig1sbb058j0f | 200 | — | 2026-12-04T20:03:20.533Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9evjh70089igjst2nectd0/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/devices/cmx9evjh70089igjst2nectd0/log-consents | 201 | — | 2026-12-04T20:03:44.750Z | false | 23 | pass | pass |
| POST /api/v1/admin/devices/cmx9evjh70089igjst2nectd0/log-requests | 202 | — | 2026-12-04T20:03:45.355Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9evjh70089igjst2nectd0/log-requests | 200 | 1 | 2026-12-04T20:03:45.355Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9evjh70089igjst2nectd0/log-requests | 200 | 1 | 2026-12-04T20:03:45.355Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9evjh70089igjst2nectd0/log-requests/cmx9evw3v00a2igjsn8blepgj/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9evjh70089igjst2nectd0/log-requests/cmx9evw3v00a2igjsn8blepgj | 200 | 1 | 2026-12-04T20:03:45.355Z | false | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmx9evjh70089igjst2nectd0/log-consents/cmx9evvn2009yigjstn7airay | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-10T21:00:00.000Z | true | 29 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 32 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 16 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | — | 2026-12-10T21:00:00.000Z | true | 68 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 474 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:03:56.257Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9ew4io00abigjscrz278so/status | 200 | — | 2026-12-04T20:03:56.257Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T20:03:56.257Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9ew4io00abigjscrz278so | 200 | — | 2026-12-04T20:03:56.257Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9ew4io00abigjscrz278so/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9ew4io00abigjscrz278so/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx9ew4io00abigjscrz278so/feed | 200 | 80 | 2026-12-04T20:03:58.716Z | true | 5315 | pass | pass |
| POST /api/v1/devices/cmx9ew4io00abigjscrz278so/events | 202 | — | — | — | 186 | pass | pass |
| POST /api/v1/devices/cmx9ew4io00abigjscrz278so/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-04T20:04:04.641Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9ew4io00abigjscrz278so/actions | 201 | — | 2026-12-04T20:04:05.244Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9ew4io00abigjscrz278so/actions | 200 | 1 | 2026-12-04T20:04:05.244Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9ew4io00abigjscrz278so/actions/cmx9ewbgc00aligjs0qnu0aqq/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9ew4io00abigjscrz278so/update?version=7.0.0&channel=stable | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 32 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 10 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/fm5we5mkv4Mp | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T20:04:07.062Z | true | 65 | pass | pass |
| DELETE /api/v1/me/devices/cmx9ew4io00abigjscrz278so | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 341 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 311 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 361 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 561 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/events | 200 | 42 | 2026-12-04T19:28:59.000Z | false | 47 | pass | pass |
| GET /api/v1/events/cmx9efkom01wfigss22po3blo/briefing?language=et | 200 | 5 | — | false | 34 | pass | pass |
| GET /api/v1/events/cmx9efkom01wfigss22po3blo/briefing?language=en | 200 | 5 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 67 | 2026-12-04T19:59:08.000Z | true | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 503 | — | — | — | 781 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/AAPL/candles?range=1M | 503 | — | — | — | 771 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/AAPL/candles?range=6M | 503 | — | — | — | 776 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/AAPL/candles?range=1Y | 503 | — | — | — | 775 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/AAPL/candles?range=5Y | 503 | — | — | — | 772 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 4924 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | true | 7279 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 503 | — | — | — | 1449 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | true | 2397 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 145 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 503 | — | — | — | 791 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 503 | — | — | — | 789 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T19:04:36.000Z | false | 33 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T19:04:35.000Z | false | 29 | pass | pass · Replay strictly after Last-Event-ID 1 |

Passed 372/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
