# Real backend endpoint audit (frontend-ready-capabilities-accepted)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 228 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 163 | pass | pass |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 243 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T18:03:55.596Z | false | 35 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T17:37:57.000Z | true | 26 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T17:41:00.000Z | true | 32 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 42 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 126 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T17:37:57.000Z | false | 1833 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 242 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 325 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 12 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 262 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 133 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 114 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 383 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 307 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T17:41:00.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx9a3zml00faig18o1l8tr6a | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T18:04:17.593Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T18:04:17.593Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T18:04:17.745Z | false | 16 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9am9jl0001ig5k5d6rb3l4 | 200 | — | 2026-12-04T18:04:17.745Z | — | 26 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9am9fc005uig1oeq5zm3pi | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 12 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 16 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9ambrn005xig1oa2r4e1mv | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9ambrn005xig1oa2r4e1mv | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 2768 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T18:04:25.825Z | — | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T17:11:00.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T18:04:27.033Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T18:04:27.033Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9amgpl0062ig1ou4q4sem5 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T18:04:25.690Z | — | 19 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T18:04:25.690Z | false | 22 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 46 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T17:41:00.000Z | false | 152 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 13 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-04T11:07:07.348Z | false | 63 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 44 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 916 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 1854 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 114 | 2026-12-04T00:00:00.000Z | false | 111 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 308 | 2026-12-04T17:12:34.000Z | false | 236 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T16:55:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T16:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 102 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T18:00:00.000Z | true | 164 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T18:00:00.000Z | true | 159 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T17:36:54.000Z | false | 110 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 432 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T17:50:00.000Z | false | 12 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T18:00:00.000Z | false | 227 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T20:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 11 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T17:50:20.000Z | false | 11 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T15:37:37.207Z | false | 7 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T18:00:00.000Z | true | 29 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T17:30:48.000Z | false | 2397 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T18:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796407200/0/0/0.png | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T18:04:35.043Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T18:04:35.043Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T18:04:35.043Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9ammw3006fig1ohiagwcd7 | 200 | — | 2026-12-04T18:04:35.043Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T18:04:36.327Z | false | 10 | pass | pass |
| POST /api/v1/me/notifications/cmx9amnvq0003ig5k0egh18wc/read | 200 | — | 2026-12-04T18:04:36.327Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T18:04:36.327Z | false | 29 | pass | pass · Replay strictly after Last-Event-ID 7972 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 40 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T18:04:38.068Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9amp83006hig1oon3d5yqu | 204 | — | — | — | 52 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:04:39.274Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T18:04:41.122Z | false | 48 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T18:04:41.715Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/0e74e5aa-41e7-404d-a6db-10a01f5c0dbe | 200 | 0 | 2026-12-04T18:04:41.705Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/217d6340-eec8-45a9-9cbd-2b161264cd04 | 200 | — | 2026-12-04T18:04:41.122Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/0e74e5aa-41e7-404d-a6db-10a01f5c0dbe/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9amq5m006iig1o1nc4jftx/home | 200 | — | 2026-12-04T18:04:41.705Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9amq5m006iig1o1nc4jftx/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9amq5m006iig1o1nc4jftx/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T18:04:47.133Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9amq5m006iig1o1nc4jftx/home-commands/claim | 200 | — | — | false | 22 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9amq5m006iig1o1nc4jftx/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/0e74e5aa-41e7-404d-a6db-10a01f5c0dbe | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T18:04:50.153Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T18:04:50.153Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9amyjs006nig1oncxwf8u8 | 200 | 0 | 2026-12-04T18:04:50.153Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9amyjs006nig1oncxwf8u8 | 200 | — | 2026-12-04T18:04:50.153Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx9amyjs006nig1oncxwf8u8/space | 200 | — | 2026-12-04T18:04:50.153Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9amyjs006nig1oncxwf8u8/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/lists | 201 | — | 2026-12-04T18:04:54.387Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9amyjs006nig1oncxwf8u8/lists/cmx9an1tf006pig1o2eltpxda | 200 | — | 2026-12-04T18:04:54.387Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/lists/cmx9an1tf006pig1o2eltpxda/items | 201 | — | 2026-12-04T18:04:55.601Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9amyjs006nig1oncxwf8u8/lists/cmx9an1tf006pig1o2eltpxda/items/cmx9an2r4006sig1otlkt9076 | 200 | — | 2026-12-04T18:04:55.601Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/notes | 201 | — | 2026-12-04T18:04:56.814Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9amyjs006nig1oncxwf8u8/notes/cmx9an3ot006uig1o3p0bcusm | 200 | — | 2026-12-04T18:04:56.814Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/reminders | 201 | — | 2026-12-04T18:04:58.032Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9amyjs006nig1oncxwf8u8/reminders/cmx9an4mn006wig1o1020ssi3 | 200 | — | 2026-12-04T18:04:58.032Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9amyjs006nig1oncxwf8u8/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 193 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T18:04:59.839Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9amyjs006nig1oncxwf8u8/devices/cmx9an60v006xig1ohg1k1eaw | 200 | — | 2026-12-04T18:04:50.153Z | false | 189 | pass | pass |
| GET /api/v1/devices/cmx9an60v006xig1ohg1k1eaw/household | 200 | — | 2026-12-04T18:04:58.032Z | false | 114 | pass | pass |
| GET /api/v1/devices/cmx9an60v006xig1ohg1k1eaw/agenda | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/devices/cmx9an60v006xig1ohg1k1eaw/household/actions | 200 | — | — | false | 218 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/devices/cmx9an60v006xig1ohg1k1eaw | 204 | — | — | — | 198 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T18:05:03.537Z | false | 184 | pass | pass |
| DELETE /api/v1/me/parcels/6a1daf8f-adee-41c8-aaa9-8a2b9ce1bd5b | 204 | — | — | — | 60 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 111 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T18:05:05.798Z | false | 1647 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 407 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0c077337-3e79-414f-b939-50881f91894d | 200 | — | 2026-12-04T18:05:05.798Z | false | 235 | pass | pass |
| POST /api/v1/me/calendars/connections/0c077337-3e79-414f-b939-50881f91894d/events | 503 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 27 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 87 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 96 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 99 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0c077337-3e79-414f-b939-50881f91894d | 204 | — | — | — | 152 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/lists/cmx9an1tf006pig1o2eltpxda/items/cmx9an2r4006sig1otlkt9076 | 204 | — | — | — | 92 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/lists/cmx9an1tf006pig1o2eltpxda | 204 | — | — | — | 107 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/notes/cmx9an3ot006uig1o3p0bcusm | 204 | — | — | — | 124 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8/reminders/cmx9an4mn006wig1o1020ssi3 | 204 | — | — | — | 110 | pass | pass |
| DELETE /api/v1/households/cmx9amyjs006nig1oncxwf8u8 | 204 | — | — | — | 216 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | true | 204 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 118 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | true | 90 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | true | 192 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | true | 164 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | true | 151 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T18:05:00.317Z | false | 4164 | pass | pass |
| GET /api/v1/me/forecast-settings | 503 | — | — | — | 2 | pass | FAIL |
| PUT /api/v1/me/forecast-settings | 503 | — | — | — | 2 | pass | FAIL |
| GET /api/v1/electricity/forecast?days=8 | 503 | — | — | — | 2 | pass | FAIL · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 503 | — | — | — | 2 | pass | FAIL · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 503 | — | — | — | 1 | pass | FAIL |
| GET /api/v1/me/feature-flags | 503 | — | — | — | 1 | pass | FAIL |
| GET /api/v1/me/analytics-settings | 503 | — | — | — | 1 | pass | FAIL |
| PUT /api/v1/me/analytics-settings | 503 | — | — | — | 3 | pass | FAIL |
| POST /api/v1/analytics/events | 503 | — | — | — | 3 | pass | FAIL · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 503 | — | — | — | 2 | pass | FAIL |
| GET /api/v1/me/email-settings | 503 | — | — | — | 2 | pass | FAIL |
| GET /api/v1/me/push-settings | 503 | — | — | — | 2 | pass | FAIL |
| PUT /api/v1/me/push-settings | 503 | — | — | — | 14 | pass | FAIL |
| GET /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | FAIL |
| PUT /api/v1/me/email-settings | 503 | — | — | — | 7 | pass | FAIL |
| GET /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | FAIL |
| POST /api/v1/email/unsubscribe?token=[redacted] | 503 | — | — | — | 3 | pass | FAIL |
| POST /api/v1/email/bounces | 503 | — | — | — | 17 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 503 | — | — | — | 2 | pass | FAIL |
| GET /api/v1/admin/email/suppressions | 503 | — | — | — | 3 | pass | FAIL |
| DELETE /api/v1/admin/email/suppressions/3838b5a3-e12a-476a-bffc-34b40e5e644c | 503 | — | — | — | 2 | pass | FAIL |
| POST /api/v1/me/feedback | 503 | — | — | — | 3 | pass | FAIL |
| GET /api/v1/me/feedback | 503 | — | — | — | 2 | pass | FAIL |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 209/232. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
