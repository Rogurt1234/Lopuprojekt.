# Real backend endpoint audit (job-recovery)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 36 | — | — | 105 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 36 | — | — | 84 | pass | pass |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2538 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T02:33:00.000Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T02:36:34.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | true | 90 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 47 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 11 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | true | 2424 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T02:33:00.000Z | false | 905 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 233 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 347 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | true | 4830 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 219 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | true | 2413 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 116 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 356 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 37 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T02:36:34.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8dq4d6002nigjoezhhvr2p | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T02:48:24.067Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T02:48:24.067Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T02:48:24.113Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8dwf1t0001igosm1kwb9pv | 200 | — | 2026-12-04T02:48:24.113Z | — | 35 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8dwf0i000migi8kwmf1t26 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8dwhca000sigi8dl0oaceg | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8dwhca000sigi8dl0oaceg | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 3197 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T02:48:32.714Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T02:32:19.000Z | false | 22 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T02:48:33.917Z | — | 17 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T02:48:33.917Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8dwmm40010igi8apifppjd | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T02:48:30.052Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T02:48:30.052Z | false | 17 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 27 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T02:36:34.000Z | false | 78 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 62 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 42 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2505 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 15 | 2026-12-03T22:45:20.000Z | false | 993 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 68 | 2026-12-04T00:00:00.000Z | false | 66 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | false | 2555 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T01:55:00.000Z | true | 2418 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T01:45:00.000Z | true | 2420 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 98 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T02:45:00.000Z | true | 324 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T02:45:00.000Z | true | 323 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T02:24:40.000Z | false | 95 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 261 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 486 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 14 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T02:40:00.000Z | false | 200 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T02:40:00.000Z | false | 192 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T04:45:00.000Z | false | 189 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | true | 283 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T02:38:47.000Z | false | 244 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | true | 2419 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 953 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 289 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T02:00:00.000Z | true | 25 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 18 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T02:21:36.000Z | false | 1815 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T02:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796352000/0/0/0.png | 200 | — | — | — | 189 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T02:48:54.312Z | — | 19 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T02:48:54.312Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T02:48:54.312Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8dx2co001pigi8ah7u2w5q | 200 | — | 2026-12-04T02:48:54.312Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T02:48:55.576Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8dx3bs0003igos5tp7xkns/read | 200 | — | 2026-12-04T02:48:55.576Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T02:48:55.576Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 5911 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T02:48:57.331Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8dx4oi001rigi82bvolqcd | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:48:58.543Z | — | 33 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T02:49:00.377Z | false | 43 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T02:49:00.981Z | false | 39 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/1039bc95-f17f-4816-9b94-9e1ab912d0e6 | 200 | 0 | 2026-12-04T02:49:00.972Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/319e5975-0941-4911-b7fb-877123cc3b3d | 200 | — | 2026-12-04T02:49:00.377Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/1039bc95-f17f-4816-9b94-9e1ab912d0e6/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8dx5m7001sigi8b9wcuene/home | 200 | — | 2026-12-04T02:49:00.972Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8dx5m7001sigi8b9wcuene/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8dx5m7001sigi8b9wcuene/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T02:49:06.405Z | false | 15 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8dx5m7001sigi8b9wcuene/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8dx5m7001sigi8b9wcuene/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/1039bc95-f17f-4816-9b94-9e1ab912d0e6 | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T02:49:09.421Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T02:49:09.421Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8dxe0d001uigi8kab723lz | 200 | 0 | 2026-12-04T02:49:09.421Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8dxe0d001uigi8kab723lz | 200 | — | 2026-12-04T02:49:09.421Z | false | 73 | pass | pass |
| GET /api/v1/households/cmx8dxe0d001uigi8kab723lz/space | 200 | — | 2026-12-04T02:49:09.421Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8dxe0d001uigi8kab723lz/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/transfer | 400 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/lists | 201 | — | 2026-12-04T02:49:13.645Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx8dxe0d001uigi8kab723lz/lists/cmx8dxh9o001wigi80lcf0wot | 200 | — | 2026-12-04T02:49:13.645Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/lists/cmx8dxh9o001wigi80lcf0wot/items | 201 | — | 2026-12-04T02:49:14.854Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8dxe0d001uigi8kab723lz/lists/cmx8dxh9o001wigi80lcf0wot/items/cmx8dxi7a001yigi8fsnxxphn | 200 | — | 2026-12-04T02:49:14.854Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/notes | 201 | — | 2026-12-04T02:49:16.062Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8dxe0d001uigi8kab723lz/notes/cmx8dxj4u0020igi8kepsf0hj | 200 | — | 2026-12-04T02:49:16.062Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/reminders | 201 | — | 2026-12-04T02:49:17.274Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8dxe0d001uigi8kab723lz/reminders/cmx8dxk2i0022igi8wcwvkcf4 | 200 | — | 2026-12-04T02:49:17.274Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8dxe0d001uigi8kab723lz/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:49:19.080Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx8dxe0d001uigi8kab723lz/devices/cmx8dxlgn0023igi8yvgd57zb | 200 | — | 2026-12-04T02:49:09.421Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx8dxlgn0023igi8yvgd57zb/household | 200 | — | 2026-12-04T02:49:17.274Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8dxlgn0023igi8yvgd57zb/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8dxlgn0023igi8yvgd57zb/household/actions | 200 | — | — | false | 40 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/devices/cmx8dxlgn0023igi8yvgd57zb | 204 | — | — | — | 38 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T02:49:22.711Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/ffba2f94-ba78-4f5d-a752-05bff35e2c7c | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T02:49:24.063Z | false | 334 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 168 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0d54dc88-9850-4a61-a406-3fee759e0dcf | 200 | — | 2026-12-04T02:49:24.063Z | false | 27 | pass | pass |
| POST /api/v1/me/calendars/connections/0d54dc88-9850-4a61-a406-3fee759e0dcf/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0d54dc88-9850-4a61-a406-3fee759e0dcf | 204 | — | — | — | 52 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/lists/cmx8dxh9o001wigi80lcf0wot/items/cmx8dxi7a001yigi8fsnxxphn | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/lists/cmx8dxh9o001wigi80lcf0wot | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/notes/cmx8dxj4u0020igi8kepsf0hj | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz/reminders/cmx8dxk2i0022igi8wcwvkcf4 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8dxe0d001uigi8kab723lz | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 45 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 93 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T02:05:00.417Z | false | 1116 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 37 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 14 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 43 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T02:49:35.676Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/2ec042b9-d546-4a05-9ade-2cb798b62625 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T02:49:37.478Z | false | 22 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T02:49:37.478Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8dxznq002jigi8ubqejejb/label | 200 | — | — | false | 20 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8dwcwy000jigi8xf5lrz8j | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-24682f09a49716879e3e | 200 | 1 | 2026-12-04T02:49:32.660Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8dxvxw0004igossq11jxwj | 200 | — | 2026-12-04T02:49:32.660Z | false | 28 | pass | pass |
| PATCH /api/v1/admin/users/cmx8dxvxw0004igossq11jxwj | 200 | — | 2026-12-04T02:49:32.660Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 86 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T02:48:52.193Z | false | 257 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 9 | 2026-12-04T02:47:07.731Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 15 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 35 | 2026-12-04T02:49:35.025Z | false | 25 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T02:49:40.504Z | false | 22 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 13 | 2026-12-04T02:49:40.519Z | false | 26 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8dwcwy000jigi8xf5lrz8j | 200 | 23 | 2026-12-04T02:49:40.552Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 37 | — | false | 21 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:49:41.101Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx8dy2gd003higi8o58mfckl/analytics-settings | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8dy2gd003higi8o58mfckl/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8dy2gd003higi8o58mfckl/feedback | 201 | — | 2026-12-04T02:49:43.520Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8dy2gd003higi8o58mfckl/feature-flags | 200 | 37 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8dy2gd003higi8o58mfckl/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8dwcwy000jigi8xf5lrz8j&paired=true&online=true | 200 | 1 | 2026-12-04T02:49:44.117Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx8dy2gd003higi8o58mfckl | 200 | — | 2026-12-04T02:49:44.117Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T02:49:44.729Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8dy594003rigi8436ywbnw | 200 | — | 2026-12-04T02:49:44.729Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8dy2gd003higi8o58mfckl | 200 | 1 | 2026-12-04T02:49:44.729Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8dy594003rigi8436ywbnw | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T02:49:46.552Z | false | 27 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T02:49:46.552Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8dy2gd003higi8o58mfckl/broadcasts | 200 | 1 | 2026-12-04T02:49:46.552Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8dy6nr0041igi83npj7yoz | 204 | — | — | — | 18 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8dxvy00005igos2wesvqs9 | 200 | — | 2026-12-04T02:49:47.769Z | false | 43 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T02:49:47.769Z | false | 158 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8dxvy00005igos2wesvqs9 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T02:49:43.520Z | false | 27 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8dxvy50007igosdrvrtg17 | 200 | — | 2026-12-04T02:49:32.669Z | false | 25 | pass | pass |
| GET /api/v1/me/devices/cmx8dy2gd003higi8o58mfckl/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8dy2gd003higi8o58mfckl/log-consents | 201 | — | 2026-12-04T02:49:49.564Z | false | 22 | pass | pass |
| POST /api/v1/admin/devices/cmx8dy2gd003higi8o58mfckl/log-requests | 202 | — | 2026-12-04T02:49:50.175Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx8dy2gd003higi8o58mfckl/log-requests | 200 | 1 | 2026-12-04T02:49:50.175Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8dy2gd003higi8o58mfckl/log-requests | 200 | 1 | 2026-12-04T02:49:50.175Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8dy2gd003higi8o58mfckl/log-requests/cmx8dy9ge004ligi84beixeyb/result | 200 | — | — | false | 19 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8dy2gd003higi8o58mfckl/log-requests/cmx8dy9ge004ligi84beixeyb | 200 | 1 | 2026-12-04T02:49:50.175Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8dy2gd003higi8o58mfckl/log-consents/cmx8dy8zg004higi8xxjx0a2r | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 50 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 72 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 380 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 19 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 70 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:50:01.047Z | — | 231 | pass | pass |
| GET /api/v1/devices/cmx8dyhue004uigi880synt59/status | 200 | — | 2026-12-04T02:50:01.047Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T02:50:01.047Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8dyhue004uigi880synt59 | 200 | — | 2026-12-04T02:50:01.047Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8dyhue004uigi880synt59/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8dyhue004uigi880synt59/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx8dyhue004uigi880synt59/feed | 200 | 80 | 2026-12-04T02:50:03.501Z | true | 5532 | pass | pass |
| POST /api/v1/devices/cmx8dyhue004uigi880synt59/events | 202 | — | — | — | 52 | pass | pass |
| POST /api/v1/devices/cmx8dyhue004uigi880synt59/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T02:50:09.630Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8dyhue004uigi880synt59/actions | 201 | — | 2026-12-04T02:50:10.243Z | — | 68 | pass | pass |
| GET /api/v1/devices/cmx8dyhue004uigi880synt59/actions | 200 | 1 | 2026-12-04T02:50:10.243Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8dyhue004uigi880synt59/actions/cmx8dyoxu005oigi86wts4gdo/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8dyhue004uigi880synt59/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 23 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/kN2iNW5hfcnI | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 31 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T02:50:12.063Z | true | 56 | pass | pass |
| DELETE /api/v1/me/devices/cmx8dyhue004uigi880synt59 | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 287 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 286 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 294 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 102 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T02:33:00.000Z | false | 1851 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 106 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 101 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 207 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 164 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 225 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 295 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 902 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1620 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1210 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 427 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 228 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 174 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 29 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 41 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 354/354. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
