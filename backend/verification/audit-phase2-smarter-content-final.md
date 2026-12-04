# Real backend endpoint audit (phase2-smarter-content-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 151 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 137 | pass | pass |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 712 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T11:40:42.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T11:44:26.000Z | false | 25 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 13 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 123 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T11:40:42.000Z | false | 882 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 224 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T09:28:52.000Z | false | 300 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 440 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 226 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 204 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 292 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 383 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 308 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 45 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T11:44:26.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx8x943500puigdgxppcnch3 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T11:51:47.515Z | — | 25 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T11:51:47.515Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T11:51:47.581Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8xb81p0001igjsctjw29yj | 200 | — | 2026-12-04T11:51:47.581Z | — | 32 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8xb7zx00aaigccnenng4e4 | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 58 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8xbac600acigccfoaqo8nd | 200 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8xbac600acigccfoaqo8nd | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1214 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T11:51:54.214Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T11:42:30.000Z | false | 31 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T11:51:55.429Z | — | 35 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T11:51:55.429Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8xbe3p00agigccpjvozedh | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T11:51:55.033Z | — | 22 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T11:51:55.033Z | false | 34 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 36 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 43 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T11:44:26.000Z | false | 90 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 14 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T11:07:07.348Z | false | 930 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 741 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1405 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 100 | 2026-12-04T00:00:00.000Z | false | 103 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 285 | 2026-12-04T11:29:05.000Z | false | 250 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T10:55:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T10:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 103 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T11:45:00.000Z | true | 1479 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T11:45:00.000Z | true | 1312 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 6 | 2026-12-04T11:30:00.000Z | false | 183 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 569 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T11:40:00.000Z | false | 280 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T11:50:00.000Z | false | 278 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T13:45:00.000Z | false | 226 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 231 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T11:42:03.000Z | false | 293 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T10:55:20.508Z | true | 2414 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T11:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T10:49:15.000Z | false | 2160 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T11:50:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796385000/0/0/0.png | 200 | — | — | — | 220 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T11:52:09.747Z | — | 22 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T11:52:09.747Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T11:52:09.747Z | — | 17 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8xbp5f00aqigcc0ho026pn | 200 | — | 2026-12-04T11:52:09.747Z | — | 16 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T11:52:11.013Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8xbq4k0003igjsz3h959f9/read | 200 | — | 2026-12-04T11:52:11.013Z | — | 28 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T11:52:11.013Z | false | 25 | pass | pass · Replay strictly after Last-Event-ID 6653 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T11:52:12.803Z | — | 55 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8xbria00asigccdzx3mmyh | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:52:13.998Z | — | 41 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T11:52:15.852Z | false | 90 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T11:52:16.471Z | false | 122 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/dfdd5e4a-51f7-4da9-acdc-c68d0b2d8639 | 200 | 0 | 2026-12-04T11:52:16.445Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/19cb1231-7293-4d4d-b7d3-cae186e895df | 200 | — | 2026-12-04T11:52:15.852Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 38 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/dfdd5e4a-51f7-4da9-acdc-c68d0b2d8639/switch | 409 | — | — | — | 37 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 29 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 42 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8xbsfi00atigccdzflg70o/home | 200 | — | 2026-12-04T11:52:16.445Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8xbsfi00atigccdzflg70o/home/actions | 409 | — | — | — | 44 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8xbsfi00atigccdzflg70o/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T11:52:21.882Z | false | 21 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8xbsfi00atigccdzflg70o/home-commands/claim | 200 | — | — | false | 24 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8xbsfi00atigccdzflg70o/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/dfdd5e4a-51f7-4da9-acdc-c68d0b2d8639 | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T11:52:24.913Z | false | 22 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T11:52:24.913Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8xc0uo00avigccjw30c4kv | 200 | 0 | 2026-12-04T11:52:24.913Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8xc0uo00avigccjw30c4kv | 200 | — | 2026-12-04T11:52:24.913Z | false | 49 | pass | pass |
| GET /api/v1/households/cmx8xc0uo00avigccjw30c4kv/space | 200 | — | 2026-12-04T11:52:24.913Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8xc0uo00avigccjw30c4kv/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/invites | 503 | — | — | — | 8 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/invites/missing | 204 | — | — | — | 16 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/lists | 201 | — | 2026-12-04T11:52:29.159Z | false | 54 | pass | pass |
| PATCH /api/v1/households/cmx8xc0uo00avigccjw30c4kv/lists/cmx8xc44m00axigccrugmetx3 | 200 | — | 2026-12-04T11:52:29.159Z | false | 62 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/lists/cmx8xc44m00axigccrugmetx3/items | 201 | — | 2026-12-04T11:52:30.362Z | false | 54 | pass | pass |
| PATCH /api/v1/households/cmx8xc0uo00avigccjw30c4kv/lists/cmx8xc44m00axigccrugmetx3/items/cmx8xc52200azigcca9se2dzs | 200 | — | 2026-12-04T11:52:30.362Z | false | 57 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/notes | 201 | — | 2026-12-04T11:52:31.565Z | false | 56 | pass | pass |
| PATCH /api/v1/households/cmx8xc0uo00avigccjw30c4kv/notes/cmx8xc5zh00b1igcc3vkeibsl | 200 | — | 2026-12-04T11:52:31.565Z | false | 68 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/reminders | 201 | — | 2026-12-04T11:52:32.774Z | false | 60 | pass | pass |
| PATCH /api/v1/households/cmx8xc0uo00avigccjw30c4kv/reminders/cmx8xc6x100b3igccjrby5j81 | 200 | — | 2026-12-04T11:52:32.774Z | false | 59 | pass | pass |
| POST /api/v1/households/cmx8xc0uo00avigccjw30c4kv/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:52:34.582Z | — | 38 | pass | pass |
| PUT /api/v1/households/cmx8xc0uo00avigccjw30c4kv/devices/cmx8xc8b900b4igcc7ogx733o | 200 | — | 2026-12-04T11:52:24.913Z | false | 71 | pass | pass |
| GET /api/v1/devices/cmx8xc8b900b4igcc7ogx733o/household | 200 | — | 2026-12-04T11:52:32.774Z | false | 41 | pass | pass |
| GET /api/v1/devices/cmx8xc8b900b4igcc7ogx733o/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8xc8b900b4igcc7ogx733o/household/actions | 200 | — | — | false | 62 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/devices/cmx8xc8b900b4igcc7ogx733o | 204 | — | — | — | 64 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T11:52:38.210Z | false | 53 | pass | pass |
| DELETE /api/v1/me/parcels/447e5b5a-d9a5-4179-932c-22f6b2942452 | 204 | — | — | — | 45 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T11:52:39.438Z | false | 288 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 216 | pass | pass |
| PATCH /api/v1/me/calendars/connections/148d8792-5c2d-4b4c-9dae-ca78f2fade59 | 200 | — | 2026-12-04T11:52:39.438Z | false | 126 | pass | pass |
| POST /api/v1/me/calendars/connections/148d8792-5c2d-4b4c-9dae-ca78f2fade59/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 3 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/148d8792-5c2d-4b4c-9dae-ca78f2fade59 | 204 | — | — | — | 54 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/lists/cmx8xc44m00axigccrugmetx3/items/cmx8xc52200azigcca9se2dzs | 204 | — | — | — | 54 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/lists/cmx8xc44m00axigccrugmetx3 | 204 | — | — | — | 55 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/notes/cmx8xc5zh00b1igcc3vkeibsl | 204 | — | — | — | 44 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv/reminders/cmx8xc6x100b3igccjrby5j81 | 204 | — | — | — | 105 | pass | pass |
| DELETE /api/v1/households/cmx8xc0uo00avigccjw30c4kv | 204 | — | — | — | 61 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 54 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 75 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 64 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 66 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 112 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T11:05:01.949Z | false | 1278 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 20 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 20 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 22 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 35 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 47 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 29 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T11:52:51.461Z | false | 39 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/9e896583-06d3-4a2d-b2f3-0ab9d3279fe1 | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T11:52:53.286Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T11:52:53.286Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8xcmqt00bkigccxzmrptso/label | 200 | — | — | false | 30 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8xb5w100a8igccftidn0uk | 200 | — | — | false | 24 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-78dd49f70e74baece19b | 200 | 1 | 2026-12-04T11:52:48.448Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/users/cmx8xcj0g0004igjsj318aco9 | 200 | — | 2026-12-04T11:52:48.448Z | false | 42 | pass | pass |
| PATCH /api/v1/admin/users/cmx8xcj0g0004igjsj318aco9 | 200 | — | 2026-12-04T11:52:48.448Z | false | 74 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 109 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T11:52:08.161Z | false | 388 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 4 | 2026-12-04T11:45:00.574Z | false | 34 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 24 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T11:52:55.040Z | false | 53 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T11:52:56.340Z | false | 39 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 32 | 2026-12-04T11:52:56.371Z | false | 76 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8xb5w100a8igccftidn0uk | 200 | 23 | 2026-12-04T11:52:56.470Z | false | 53 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 88 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:52:56.926Z | — | 39 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T11:52:58.767Z | false | 47 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8xcqz200cnigccgyz1prge | 200 | — | 2026-12-04T11:52:58.767Z | false | 42 | pass | pass |
| GET /api/v1/admin/experiments/cmx8xcqz200cnigccgyz1prge/results | 200 | 0 | 2026-12-04T11:52:58.767Z | false | 56 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 29 | pass | pass |
| POST /api/v1/me/experiments/cmx8xcqz200cnigccgyz1prge/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/experiments | 200 | 0 | — | false | 26 | pass | pass |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/experiments/cmx8xcqz200cnigccgyz1prge/events | 202 | — | — | false | 20 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 179 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T11:53:00.784Z | false | 480 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/releases?version=0.0.0-audit.probebe98939419356d86 | 200 | 0 | — | false | 297 | pass | pass |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/releases/cmx8xct6500cuigcci66lapup/seen | 404 | — | — | — | 160 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8x96m800q2igdgf2p8a5b5/translation?language=et | 200 | — | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 83 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/translations | 200 | 1 | — | false | 42 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8xb45500a7igccw6ax83jw/briefing/audio?lang=et | 200 | — | — | false | 112 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 31 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/narration | 200 | — | — | false | 50 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 3 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8xb45500a7igccw6ax83jw/coverage | 200 | 2 | 2026-12-02T12:31:42.000Z | false | 61 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/coverage | 200 | 2 | 2026-12-02T12:31:42.000Z | false | 54 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8ul0cv0037igs4xnayd7rf/summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 71 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/story-summary | 200 | 3 | 2026-12-04T10:30:10.000Z | false | 59 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T11:50:02.276Z | false | 22 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T11:28:52.039Z | false | 37 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 6 | 2026-12-04T11:28:52.081Z | false | 45 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T11:53:07.379Z | false | 28 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/analytics-settings | 200 | — | — | false | 59 | pass | pass |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/feedback | 201 | — | 2026-12-04T11:53:08.585Z | false | 28 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/feature-flags | 200 | 49 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8xb5w100a8igccftidn0uk&paired=true&online=true | 200 | 1 | 2026-12-04T11:53:09.182Z | false | 21 | pass | pass |
| GET /api/v1/admin/devices/cmx8xcpjy00ciigcc6syf2du9 | 200 | — | 2026-12-04T11:53:09.182Z | false | 35 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T11:53:09.798Z | false | 32 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8xczhh00dhigccxj40smb1 | 200 | — | 2026-12-04T11:53:09.798Z | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8xcpjy00ciigcc6syf2du9 | 200 | 1 | 2026-12-04T11:53:09.798Z | false | 44 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8xczhh00dhigccxj40smb1 | 204 | — | — | — | 39 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T11:53:11.609Z | false | 31 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T11:53:11.609Z | false | 31 | pass | pass |
| GET /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/broadcasts | 200 | 1 | 2026-12-04T11:53:11.609Z | false | 43 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8xd0vs00drigcc4zhgy8vx | 204 | — | — | — | 31 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8xcj0z0005igjsopg21zvg | 200 | — | 2026-12-04T11:53:12.817Z | false | 35 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T11:53:12.817Z | false | 53 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8xcj0z0005igjsopg21zvg | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T11:53:08.585Z | false | 55 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8xcj1b0007igjsrtjmvjks | 200 | — | 2026-12-04T11:52:48.480Z | false | 28 | pass | pass |
| GET /api/v1/me/devices/cmx8xcpjy00ciigcc6syf2du9/log-consents | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/me/devices/cmx8xcpjy00ciigcc6syf2du9/log-consents | 201 | — | 2026-12-04T11:53:14.616Z | false | 24 | pass | pass |
| POST /api/v1/admin/devices/cmx8xcpjy00ciigcc6syf2du9/log-requests | 202 | — | 2026-12-04T11:53:15.244Z | false | 46 | pass | pass |
| GET /api/v1/admin/devices/cmx8xcpjy00ciigcc6syf2du9/log-requests | 200 | 1 | 2026-12-04T11:53:15.244Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/log-requests | 200 | 1 | 2026-12-04T11:53:15.244Z | false | 26 | pass | pass |
| POST /api/v1/devices/cmx8xcpjy00ciigcc6syf2du9/log-requests/cmx8xd3os00ebigccoiif94s8/result | 200 | — | — | false | 21 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8xcpjy00ciigcc6syf2du9/log-requests/cmx8xd3os00ebigccoiif94s8 | 200 | 1 | 2026-12-04T11:53:15.244Z | false | 24 | pass | pass |
| DELETE /api/v1/me/devices/cmx8xcpjy00ciigcc6syf2du9/log-consents/cmx8xd37c00e7igccudzb4a29 | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 38 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 70 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 16 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 71 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 60 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 62 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 96 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 58 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 60 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 71 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 58 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 57 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 21 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 419 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 11 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 25 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 18 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 40 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T11:53:26.137Z | — | 38 | pass | pass |
| GET /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/status | 200 | — | 2026-12-04T11:53:26.137Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T11:53:26.137Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8xdc3d00ekigcc53kmdpix | 200 | — | 2026-12-04T11:53:26.137Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/display-settings | 200 | 11 | — | — | 60 | pass | pass |
| GET /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/feed | 200 | 80 | 2026-12-04T11:53:28.630Z | false | 3301 | pass | pass |
| POST /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/events | 202 | — | — | — | 55 | pass | pass |
| POST /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T11:53:32.535Z | false | 25 | pass | pass |
| POST /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/actions | 201 | — | 2026-12-04T11:53:33.134Z | — | 28 | pass | pass |
| GET /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/actions | 200 | 1 | 2026-12-04T11:53:33.134Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/actions/cmx8xdhhq00f0igccpaj4v6il/ack | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/devices/cmx8xdc3d00ekigcc53kmdpix/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 22 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 15 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/RnPPz3PKLaWJ | 302 | — | — | — | 32 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T11:53:34.943Z | false | 133 | pass | pass |
| DELETE /api/v1/me/devices/cmx8xdc3d00ekigcc53kmdpix | 204 | — | — | — | 44 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 312 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 297 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 338 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 121 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T11:40:42.000Z | false | 2047 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 83 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 76 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 237 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 309 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 2470 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1527 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 507 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 43 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 323 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 72 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 70 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 382/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
