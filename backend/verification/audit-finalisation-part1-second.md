# Real backend endpoint audit (finalisation-part1-second)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 234 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 215 | pass | pass |
| GET /health/ready | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 401 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 308 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | true | 2521 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 15 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 10 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 7 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T05:39:22.259Z | false | 32 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T05:39:23.811Z | false | 133 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T05:39:23.916Z | false | 37 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T05:26:25.000Z | true | 22 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T05:26:25.000Z | true | 38 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 32 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 84 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 95 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 37 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 16 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 60 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 16 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 11 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T05:26:25.000Z | false | 105 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 235 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T05:39:25.049Z | false | 457 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 18 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 125 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 395 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 245 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 20 | — | false | 257 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 289 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T05:39:26.660Z | false | 20 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T05:39:26.682Z | false | 21 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T05:39:26.713Z | false | 30 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 18 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 36 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T05:26:25.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx9z71w5006pign4fe90peg4 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T05:39:29.106Z | — | 50 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T05:39:29.106Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T05:39:29.192Z | false | 11 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9zgaaw0001igr41lhmphoi | 200 | — | 2026-12-05T05:39:29.192Z | — | 24 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9zga8i0046igycpwyyzcmi | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9zgck1004aigycervhear3 | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9zgck1004aigycervhear3 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 9 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 318 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T05:39:35.148Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T05:01:07.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T05:39:36.358Z | — | 17 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T05:39:36.358Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9zgfty004figycq8bogi5g | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T05:39:35.015Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T05:39:35.015Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 17 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 51 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 500 | — | — | — | 106 | pass | FAIL · Unexpected server error: RESPONSE_SCHEMA_ERROR. |
| GET /api/v1/layers | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-05T03:36:38.309Z | false | 1025 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 3049 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1246 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 332 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 19 | 2026-12-04T22:26:01.000Z | false | 527 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 63 | 2026-12-05T00:00:00.000Z | false | 1452 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 223 | 2026-12-05T04:04:40.000Z | false | 2638 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T04:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T04:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 206 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T05:30:00.000Z | true | 1011 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T05:30:00.000Z | true | 603 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T04:56:00.000Z | false | 120 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 307 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 11 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 539 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 129 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T05:30:00.000Z | false | 687 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T05:30:00.000Z | false | 185 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T07:30:00.000Z | false | 189 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 205 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 203 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T02:58:36.708Z | false | 2149 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 314 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 298 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T05:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 39 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T22:36:44.000Z | false | 136 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T05:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796448600/0/0/0.png | 200 | — | — | — | 213 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T05:39:55.198Z | — | 21 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T05:39:55.198Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T05:39:55.198Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9zgud9004vigyca8w0y8wz | 200 | — | 2026-12-05T05:39:55.198Z | — | 14 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T05:39:56.479Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx9zgvcv0003igr4hxeojjgf/read | 200 | — | 2026-12-05T05:39:56.479Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T05:39:56.479Z | false | 27 | pass | pass · Replay strictly after Last-Event-ID 9645 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T05:39:58.209Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9zgwow004xigycu2f516zq | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 244 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T05:39:59.414Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 13 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T05:40:01.250Z | false | 43 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T05:40:01.852Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/187fbf16-0606-4f5e-8a79-e9c5eea8c9fd | 200 | 0 | 2026-12-05T05:40:01.845Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/2d76eddf-6847-4373-9f18-c99c07ae7d96 | 200 | — | 2026-12-05T05:40:01.250Z | false | 9 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/187fbf16-0606-4f5e-8a79-e9c5eea8c9fd/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9zgxmd004yigycktnoricg/home | 200 | — | 2026-12-05T05:40:01.845Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9zgxmd004yigycktnoricg/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9zgxmd004yigycktnoricg/automations/audit-missing/override | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T05:40:07.267Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9zgxmd004yigycktnoricg/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9zgxmd004yigycktnoricg/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/187fbf16-0606-4f5e-8a79-e9c5eea8c9fd | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T05:40:10.314Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T05:40:10.314Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9zh616005ligyc31pvhija | 200 | 0 | 2026-12-05T05:40:10.314Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx9zh616005ligyc31pvhija | 200 | — | 2026-12-05T05:40:10.314Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx9zh616005ligyc31pvhija/space | 200 | — | 2026-12-05T05:40:10.314Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9zh616005ligyc31pvhija/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/invites/missing | 204 | — | — | — | 17 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/lists | 201 | — | 2026-12-05T05:40:14.543Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9zh616005ligyc31pvhija/lists/cmx9zh9an005nigyc1fn9fzc8 | 200 | — | 2026-12-05T05:40:14.543Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/lists/cmx9zh9an005nigyc1fn9fzc8/items | 201 | — | 2026-12-05T05:40:15.750Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9zh616005ligyc31pvhija/lists/cmx9zh9an005nigyc1fn9fzc8/items/cmx9zha85005qigycukq9hsqz | 200 | — | 2026-12-05T05:40:15.750Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/notes | 201 | — | 2026-12-05T05:40:16.970Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx9zh616005ligyc31pvhija/notes/cmx9zhb62005sigycl7uan65q | 200 | — | 2026-12-05T05:40:16.970Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/reminders | 201 | — | 2026-12-05T05:40:18.180Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9zh616005ligyc31pvhija/reminders/cmx9zhc3n005uigyc9rdx624s | 200 | — | 2026-12-05T05:40:18.180Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx9zh616005ligyc31pvhija/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T05:40:19.987Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9zh616005ligyc31pvhija/devices/cmx9zhdhu005vigyc1uk6c10g | 200 | — | 2026-12-05T05:40:10.314Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx9zhdhu005vigyc1uk6c10g/household | 200 | — | 2026-12-05T05:40:18.180Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9zhdhu005vigyc1uk6c10g/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9zhdhu005vigyc1uk6c10g/household/actions | 200 | — | — | false | 42 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/devices/cmx9zhdhu005vigyc1uk6c10g | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T05:40:23.638Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/755d3632-c969-41c2-8517-ca1dd6b7482a | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T05:40:24.862Z | false | 226 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 180 | pass | pass |
| PATCH /api/v1/me/calendars/connections/207fb637-5abd-450b-9b5f-db07dfff2a90 | 200 | — | 2026-12-05T05:40:24.862Z | false | 36 | pass | pass |
| POST /api/v1/me/calendars/connections/207fb637-5abd-450b-9b5f-db07dfff2a90/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/207fb637-5abd-450b-9b5f-db07dfff2a90 | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/lists/cmx9zh9an005nigyc1fn9fzc8/items/cmx9zha85005qigycukq9hsqz | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/lists/cmx9zh9an005nigyc1fn9fzc8 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/notes/cmx9zhb62005sigycl7uan65q | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija/reminders/cmx9zhc3n005uigyc9rdx624s | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9zh616005ligyc31pvhija | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 59 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 52 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 49 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 98 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T04:05:00.367Z | false | 1237 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T05:40:36.744Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/be650c98-1f10-4c58-981c-055ec4709470 | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T05:40:38.552Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T05:40:38.552Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9zhrtk006gigyc5nqj5td8/label | 200 | — | — | false | 20 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9zg3mb002migycmhy5vzdd | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-e9900f4660e73d99e84e | 200 | 1 | 2026-12-05T05:40:33.717Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/users/cmx9zho390004igr40joac0ej | 200 | — | 2026-12-05T05:40:33.717Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx9zho390004igr40joac0ej | 200 | — | 2026-12-05T05:40:33.717Z | false | 27 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 139 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T05:39:54.676Z | false | 778 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 13 | 2026-12-05T05:37:41.913Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T05:40:40.006Z | false | 39 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T05:40:41.955Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 1 | 2026-12-05T05:40:41.968Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9zg3mb002migycmhy5vzdd | 200 | 24 | 2026-12-05T05:40:42.004Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 23 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T05:40:42.549Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T05:40:44.383Z | false | 24 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9zhwbi007kigycumnc2u5g | 200 | — | 2026-12-05T05:40:44.383Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9zhwbi007kigycumnc2u5g/results | 200 | 0 | 2026-12-05T05:40:44.383Z | false | 32 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx9zhwbi007kigycumnc2u5g/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/experiments/cmx9zhwbi007kigycumnc2u5g/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T05:40:46.228Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/releases?version=0.0.0-audit.probedf0f54425cc76c8d | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/releases/cmx9zhy6p007sigyceqzljdn5/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9z6ync0058ign4jh8yg4tj/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/translations | 200 | 1 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9ze176001eigycicvgbrux/briefing/audio?lang=et | 200 | — | — | false | 126 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 88 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/narration | 200 | — | — | false | 103 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 5 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9ze176001eigycicvgbrux/coverage | 200 | 2 | 2026-12-04T17:17:58.000Z | false | 31 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/coverage | 200 | 2 | 2026-12-04T17:17:58.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/story-summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T05:32:09.530Z | false | 19 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:06:31.950Z | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T03:06:31.979Z | false | 35 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T05:40:51.021Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/analytics-settings | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/analytics/events | 202 | — | — | false | 96 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/feedback | 201 | — | 2026-12-05T05:40:52.222Z | false | 17 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9zhuwl007figyc1jbg0p0f/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9zg3mb002migycmhy5vzdd&paired=true&online=true | 200 | 1 | 2026-12-05T05:40:52.819Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9zhuwl007figyc1jbg0p0f | 200 | — | 2026-12-05T05:40:52.819Z | false | 19 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T05:40:53.428Z | false | 21 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9zi3as008gigycm8obenxw | 200 | — | 2026-12-05T05:40:53.428Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9zhuwl007figyc1jbg0p0f | 200 | 1 | 2026-12-05T05:40:53.428Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9zi3as008gigycm8obenxw | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/admin/broadcasts | 400 | — | — | — | 10 | pass | FAIL · Targets only this disposable virtual device; no fleet message. Unexpected server error: VALIDATION_ERROR. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 298/301. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
