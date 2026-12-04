# Real backend endpoint audit (frontend-ready-clean-recheck)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 30 | — | — | 43 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 30 | — | — | 14 | pass | pass |
| GET /health/ready | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 201 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T12:17:00.000Z | false | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T12:17:57.000Z | false | 14 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 16 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 41 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 107 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T12:17:00.000Z | false | 332 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 57 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T08:42:08.000Z | false | 54 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 378 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 17 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 437 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 116 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 349 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 308 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T12:17:57.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8ybq2u02c6igdkuez8tgxm | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T12:24:18.751Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T12:24:18.751Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T12:24:18.860Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8yh1nv0001igdkkn5td711 | 200 | — | 2026-12-04T12:24:18.860Z | — | 18 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8yh1kv02icigdkq0gzsnuk | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8yh3wz02ifigdko8cimgwc | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8yh3wz02ifigdko8cimgwc | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 54 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 10 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-10 | false | 505 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T12:24:24.797Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T12:17:00.000Z | false | 25 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T12:24:26.004Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T12:24:26.004Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8yh76b02ikigdk209amx7e | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T12:24:25.012Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T12:24:25.012Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 35 | pass | pass |
| GET /metrics | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T12:17:57.000Z | false | 79 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T11:07:07.348Z | false | 58 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 53 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 11 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T09:28:54.000Z | false | 322 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 23 | 2026-12-04T00:00:00.000Z | false | 34 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 1 | 2026-12-04T10:15:22.000Z | false | 303 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T11:55:00.000Z | false | 111 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T11:45:00.000Z | false | 73 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 47 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 1 | 2026-12-04T12:15:00.000Z | true | 999 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T12:15:00.000Z | true | 315 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-04T12:17:57.000Z | false | 105 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-11-05 | true | 292 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 498 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 18 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T12:10:00.000Z | false | 405 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T12:20:00.000Z | false | 206 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T14:15:00.000Z | false | 182 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 203 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T12:14:26.000Z | false | 196 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T11:38:28.595Z | false | 2210 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 1186 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 908 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T12:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 611 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T12:20:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796386800/0/0/0.png | 200 | — | — | — | 185 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T12:24:36.465Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T12:24:36.465Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T12:24:36.465Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8yhf8x02iyigdkhpxeeitu | 200 | — | 2026-12-04T12:24:36.465Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T12:24:37.738Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx8yhg8a0003igdkhnrmxf31/read | 200 | — | 2026-12-04T12:24:37.738Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T12:24:37.738Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 83 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T12:24:39.496Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8yhhl402j0igdkcffbuf9x | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:24:40.710Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T12:24:42.545Z | false | 49 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T12:24:43.138Z | false | 31 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/bb1d5f64-6e29-4309-952b-f462ef2df12c | 200 | 0 | 2026-12-04T12:24:43.131Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/c4f916af-95a0-4c6c-9401-6db288ce6439 | 200 | — | 2026-12-04T12:24:42.545Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/bb1d5f64-6e29-4309-952b-f462ef2df12c/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 14 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8yhiiu02j2igdk5b7tukv5/home | 200 | — | 2026-12-04T12:24:43.131Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx8yhiiu02j2igdk5b7tukv5/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8yhiiu02j2igdk5b7tukv5/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T12:24:48.581Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8yhiiu02j2igdk5b7tukv5/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8yhiiu02j2igdk5b7tukv5/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/bb1d5f64-6e29-4309-952b-f462ef2df12c | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T12:24:51.611Z | false | 15 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T12:24:51.611Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8yhqxn02j6igdkpggm9iac | 200 | 0 | 2026-12-04T12:24:51.611Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8yhqxn02j6igdkpggm9iac | 200 | — | 2026-12-04T12:24:51.611Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/space | 200 | — | 2026-12-04T12:24:51.611Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/lists | 201 | — | 2026-12-04T12:24:55.842Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/lists/cmx8yhu7602j9igdku6djnu0p | 200 | — | 2026-12-04T12:24:55.842Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/lists/cmx8yhu7602j9igdku6djnu0p/items | 201 | — | 2026-12-04T12:24:57.056Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/lists/cmx8yhu7602j9igdku6djnu0p/items/cmx8yhv4w02jbigdk3qu5wmds | 200 | — | 2026-12-04T12:24:57.056Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/notes | 201 | — | 2026-12-04T12:24:58.266Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/notes/cmx8yhw2h02jdigdkp7mp5mqo | 200 | — | 2026-12-04T12:24:58.266Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/reminders | 201 | — | 2026-12-04T12:24:59.476Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/reminders/cmx8yhx0402jfigdkomzurx3g | 200 | — | 2026-12-04T12:24:59.476Z | false | 392 | pass | pass |
| POST /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:25:01.283Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/devices/cmx8yhyeb02jyigdkp7n904rb | 200 | — | 2026-12-04T12:24:51.611Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmx8yhyeb02jyigdkp7n904rb/household | 200 | — | 2026-12-04T12:24:59.476Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx8yhyeb02jyigdkp7n904rb/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8yhyeb02jyigdkp7n904rb/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/devices/cmx8yhyeb02jyigdkp7n904rb | 204 | — | — | — | 42 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T12:25:04.925Z | false | 196 | pass | pass |
| DELETE /api/v1/me/parcels/ced10d00-18f0-4bac-a423-48a3862918dc | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T12:25:06.157Z | false | 323 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 300 | pass | pass |
| PATCH /api/v1/me/calendars/connections/47c91c93-7ca9-4920-a784-c19e3dcf0b9c | 200 | — | 2026-12-04T12:25:06.157Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/47c91c93-7ca9-4920-a784-c19e3dcf0b9c/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/47c91c93-7ca9-4920-a784-c19e3dcf0b9c | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/lists/cmx8yhu7602j9igdku6djnu0p/items/cmx8yhv4w02jbigdk3qu5wmds | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/lists/cmx8yhu7602j9igdku6djnu0p | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/notes/cmx8yhw2h02jdigdkp7mp5mqo | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac/reminders/cmx8yhx0402jfigdkomzurx3g | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx8yhqxn02j6igdkpggm9iac | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T21:45:00.000Z | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 1 | 2026-12-05 | false | 52 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 1 | 2026-12-05 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 1 | 2026-12-05 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-05T19:00:00.000Z | false | 87 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T12:25:17.069Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/fd5ebcde-3bcd-4e82-91a4-79e970e9d979 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T12:25:18.880Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T12:25:18.880Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8yibz302khigdkdeka4moh/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8ygzh402iaigdkv9x9xi3w | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-adbb21cd46eb0215e196 | 200 | 1 | 2026-12-04T12:25:14.038Z | false | 12 | pass | pass |
| PATCH /api/v1/admin/users/cmx8yi88m0004igdkujrewzc2 | 200 | — | 2026-12-04T12:25:14.038Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx8yi88m0004igdkujrewzc2 | 200 | — | 2026-12-04T12:25:14.038Z | false | 26 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 30 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T12:24:35.616Z | false | 56 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T12:25:20.009Z | false | 19 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T12:25:21.907Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 3 | 2026-12-04T12:25:21.917Z | false | 21 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8ygzh402iaigdkv9x9xi3w | 200 | 23 | 2026-12-04T12:25:21.948Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:25:22.507Z | — | 16 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T12:25:24.334Z | false | 20 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8yig6m02lligdk6qyedcdy | 200 | — | 2026-12-04T12:25:24.334Z | false | 18 | pass | pass |
| GET /api/v1/admin/experiments/cmx8yig6m02lligdk6qyedcdy/results | 200 | 0 | 2026-12-04T12:25:24.334Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/experiments/cmx8yig6m02lligdk6qyedcdy/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/experiments/cmx8yig6m02lligdk6qyedcdy/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T12:25:26.183Z | false | 19 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/releases?version=0.0.0-audit.probe2ab114a0df7ecfae | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/releases/cmx8yii1w02ltigdkshsaog90/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8ybq2u02c6igdkuez8tgxm/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/translations | 200 | 1 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8y4g2w00znigdkskp2b0us/briefing/audio?lang=et | 200 | — | — | false | 100 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 25 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/narration | 200 | — | — | false | 41 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8ybs8i02dligdkss8y4vjy/coverage | 200 | 2 | 2026-12-03T07:15:29.000Z | false | 27 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/coverage | 200 | 2 | 2026-12-03T07:15:29.000Z | false | 35 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8ybs7m02d9igdk1ce8d1fy/summary | 200 | 3 | 2026-12-04T06:32:22.000Z | false | 28 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/story-summary | 200 | 3 | 2026-12-04T06:32:22.000Z | false | 40 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T12:20:00.686Z | false | 15 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T12:16:56.765Z | false | 21 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 2 | 2026-12-04T12:16:56.795Z | false | 20 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T12:25:30.996Z | false | 17 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/analytics-settings | 200 | — | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/feedback | 201 | — | 2026-12-04T12:25:32.211Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8ygzh402iaigdkv9x9xi3w&paired=true&online=true | 200 | 1 | 2026-12-04T12:25:32.808Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx8yieru02lgigdkn6ke04qc | 200 | — | 2026-12-04T12:25:32.808Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T12:25:33.419Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8yin6z02miigdk81vlrt1j | 200 | — | 2026-12-04T12:25:33.419Z | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8yieru02lgigdkn6ke04qc | 200 | 1 | 2026-12-04T12:25:33.419Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8yin6z02miigdk81vlrt1j | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T12:25:35.256Z | false | 51 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T12:25:35.256Z | false | 40 | pass | pass |
| GET /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/broadcasts | 200 | 1 | 2026-12-04T12:25:35.256Z | false | 55 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8yiom002mtigdktr3xe9fl | 204 | — | — | — | 64 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8yi88r0005igdk759q1aaa | 200 | — | 2026-12-04T12:25:36.494Z | false | 103 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T12:25:36.494Z | false | 40 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8yi88r0005igdk759q1aaa | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T12:25:32.211Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8yi88w0007igdke5pgkavf | 200 | — | 2026-12-04T12:25:14.048Z | false | 18 | pass | pass |
| GET /api/v1/me/devices/cmx8yieru02lgigdkn6ke04qc/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8yieru02lgigdkn6ke04qc/log-consents | 201 | — | 2026-12-04T12:25:38.264Z | false | 19 | pass | pass |
| POST /api/v1/admin/devices/cmx8yieru02lgigdkn6ke04qc/log-requests | 202 | — | 2026-12-04T12:25:38.880Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmx8yieru02lgigdkn6ke04qc/log-requests | 200 | 1 | 2026-12-04T12:25:38.880Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/log-requests | 200 | 1 | 2026-12-04T12:25:38.880Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8yieru02lgigdkn6ke04qc/log-requests/cmx8yiren02ndigdke10457ha/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8yieru02lgigdkn6ke04qc/log-requests/cmx8yiren02ndigdke10457ha | 200 | 1 | 2026-12-04T12:25:38.880Z | false | 17 | pass | pass |
| DELETE /api/v1/me/devices/cmx8yieru02lgigdkn6ke04qc/log-consents/cmx8yiqxj02n9igdk5duxjm6q | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-10T21:00:00.000Z | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 29 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 60 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 407 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T12:25:49.793Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8yizts02noigdku80t4r6r/status | 200 | — | 2026-12-04T12:25:49.793Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T12:25:49.793Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8yizts02noigdku80t4r6r | 200 | — | 2026-12-04T12:25:49.793Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx8yizts02noigdku80t4r6r/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| PUT /api/v1/devices/cmx8yizts02noigdku80t4r6r/display-settings | 200 | 11 | — | — | 25 | pass | pass |
| GET /api/v1/devices/cmx8yizts02noigdku80t4r6r/feed | 200 | 80 | 2026-12-04T12:25:52.252Z | false | 2756 | pass | pass |
| POST /api/v1/devices/cmx8yizts02noigdku80t4r6r/events | 202 | — | — | — | 72 | pass | pass |
| POST /api/v1/devices/cmx8yizts02noigdku80t4r6r/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-04T12:25:55.604Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8yizts02noigdku80t4r6r/actions | 201 | — | 2026-12-04T12:25:56.211Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8yizts02noigdku80t4r6r/actions | 200 | 1 | 2026-12-04T12:25:56.211Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8yizts02noigdku80t4r6r/actions/cmx8yj4s302quigdk5niwkzjz/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8yizts02noigdku80t4r6r/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 8 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 9 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/7t_6b5cKM7P3 | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T12:25:58.029Z | false | 55 | pass | pass |
| DELETE /api/v1/me/devices/cmx8yizts02noigdku80t4r6r | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 72 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 630 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 326 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 458 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 125 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 46 | 2026-12-04T12:17:00.000Z | false | 727 | pass | pass |
| GET /api/v1/events/cmx8ybs7m02d9igdk1ce8d1fy/briefing?language=et | 200 | 4 | — | false | 74 | pass | pass |
| GET /api/v1/events/cmx8ybs7m02d9igdk1ce8d1fy/briefing?language=en | 200 | 4 | — | false | 75 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 285 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 218 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 304 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 781 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 1215 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 3297 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 5 | — | true | 1039 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 310 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | true | 31 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 170 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T21:00:01.000Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T12:14:26.210Z | false | 27 | pass | pass · Replay strictly after Last-Event-ID 2 |

Passed 382/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
