# Real backend endpoint audit (phase2-summary)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 39 | — | — | 120 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 39 | — | — | 108 | pass | pass |
| GET /health/ready | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2540 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 14 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T08:04:08.000Z | false | 21 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T08:12:25.000Z | false | 66 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 67 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 52 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 185 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 16 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 55 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T08:04:08.000Z | false | 878 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 213 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T05:26:00.000Z | false | 366 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 48 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 399 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 250 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 223 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 180 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 383 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 303 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 29 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T08:12:25.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8pm3bk002ligpcfbmvgu89 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T08:27:45.854Z | — | 17 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T08:27:45.854Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T08:27:45.910Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8q0uba0001ig0g0amiaosu | 200 | — | 2026-12-04T08:27:45.910Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8q0u9q001wigd8pi56r4d0 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8q0wlv001yigd8absrrrge | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8q0wlv001yigd8absrrrge | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 1122 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T08:27:52.449Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T08:04:08.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T08:27:53.674Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T08:27:53.674Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8q10ay0022igd8baa4ueyv | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T08:27:50.020Z | — | 18 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T08:27:50.020Z | false | 20 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T08:15:11.000Z | false | 88 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T06:34:55.847Z | false | 743 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 63 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 936 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1021 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 92 | 2026-12-04T00:00:00.000Z | false | 1865 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 219 | 2026-12-04T07:50:30.000Z | false | 2605 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T07:55:00.000Z | false | 118 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T07:45:00.000Z | false | 67 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 100 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T08:15:00.000Z | true | 583 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T08:15:00.000Z | true | 309 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T07:45:26.000Z | false | 108 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 491 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T08:20:00.000Z | false | 174 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T08:20:00.000Z | false | 236 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T10:15:00.000Z | false | 191 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 266 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T08:17:57.000Z | false | 255 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | true | 2413 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T08:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 22 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T07:40:00.000Z | false | 1799 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T08:20:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796372400/0/0/0.png | 200 | — | — | — | 229 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T08:28:09.253Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T08:28:09.253Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T08:28:09.253Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8q1cbo002figd8puqfazto | 200 | — | 2026-12-04T08:28:09.253Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T08:28:10.521Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx8q1daw0003ig0ghz9godef/read | 200 | — | 2026-12-04T08:28:10.521Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T08:28:10.521Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 6228 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T08:28:12.279Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8q1enq002higd8wsq8jbwg | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 29 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:28:13.504Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T08:28:15.330Z | false | 51 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T08:28:15.927Z | false | 43 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/b0fd39c5-1950-4236-90ef-41f511760066 | 200 | 0 | 2026-12-04T08:28:15.919Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/63c49866-2515-4ca4-a3f9-32333166add1 | 200 | — | 2026-12-04T08:28:15.330Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/b0fd39c5-1950-4236-90ef-41f511760066/switch | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8q1flr002iigd852jlcr9d/home | 200 | — | 2026-12-04T08:28:15.919Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8q1flr002iigd852jlcr9d/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8q1flr002iigd852jlcr9d/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T08:28:21.357Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8q1flr002iigd852jlcr9d/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8q1flr002iigd852jlcr9d/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/b0fd39c5-1950-4236-90ef-41f511760066 | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T08:28:24.382Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T08:28:24.382Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8q1nzy002kigd8m15xf9e1 | 200 | 0 | 2026-12-04T08:28:24.382Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx8q1nzy002kigd8m15xf9e1 | 200 | — | 2026-12-04T08:28:24.382Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/space | 200 | — | 2026-12-04T08:28:24.382Z | false | 12 | pass | pass |
| GET /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/invites | 200 | 0 | — | false | 39 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/lists | 201 | — | 2026-12-04T08:28:28.651Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/lists/cmx8q1raj002migd8fgpbtyct | 200 | — | 2026-12-04T08:28:28.651Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/lists/cmx8q1raj002migd8fgpbtyct/items | 201 | — | 2026-12-04T08:28:29.862Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/lists/cmx8q1raj002migd8fgpbtyct/items/cmx8q1s85002oigd8h2pxm2fe | 200 | — | 2026-12-04T08:28:29.862Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/notes | 201 | — | 2026-12-04T08:28:31.071Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/notes/cmx8q1t5q002qigd84j4ohets | 200 | — | 2026-12-04T08:28:31.071Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/reminders | 201 | — | 2026-12-04T08:28:32.290Z | false | 38 | pass | pass |
| PATCH /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/reminders/cmx8q1u3l002sigd8mmjkbbdf | 200 | — | 2026-12-04T08:28:32.290Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:28:34.103Z | — | 23 | pass | pass |
| PUT /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/devices/cmx8q1vhz002tigd8prm5hkcc | 200 | — | 2026-12-04T08:28:24.382Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx8q1vhz002tigd8prm5hkcc/household | 200 | — | 2026-12-04T08:28:32.290Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8q1vhz002tigd8prm5hkcc/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8q1vhz002tigd8prm5hkcc/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/devices/cmx8q1vhz002tigd8prm5hkcc | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T08:28:37.739Z | false | 39 | pass | pass |
| DELETE /api/v1/me/parcels/14909f1c-92a7-404e-9223-fa6bcef05748 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T08:28:39.059Z | false | 315 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 190 | pass | pass |
| PATCH /api/v1/me/calendars/connections/e6da768c-27f0-49c5-bb79-7c90c972628e | 200 | — | 2026-12-04T08:28:39.059Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/e6da768c-27f0-49c5-bb79-7c90c972628e/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/e6da768c-27f0-49c5-bb79-7c90c972628e | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/lists/cmx8q1raj002migd8fgpbtyct/items/cmx8q1s85002oigd8h2pxm2fe | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/lists/cmx8q1raj002migd8fgpbtyct | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/notes/cmx8q1t5q002qigd84j4ohets | 204 | — | — | — | 73 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1/reminders/cmx8q1u3l002sigd8mmjkbbdf | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8q1nzy002kigd8m15xf9e1 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | true | 54 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | true | 62 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | true | 49 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | true | 47 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | true | 100 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T08:05:02.074Z | false | 3444 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 14 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 47 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T08:28:53.121Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/b754b694-4f3d-42c1-b9ff-826a47553749 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T08:28:54.933Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T08:28:54.933Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8q2bkk0039igd8m78iwef1/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8q0s67001uigd80t0hxb7j | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-238f5acfd330fa6c7ddc | 200 | 1 | 2026-12-04T08:28:50.101Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx8q27ud0004ig0gvir7wpcm | 200 | — | 2026-12-04T08:28:50.101Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx8q27ud0004ig0gvir7wpcm | 200 | — | 2026-12-04T08:28:50.101Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 58 | — | false | 87 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 62 | 2026-12-04T08:28:07.849Z | false | 380 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T08:21:58.333Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T08:28:55.019Z | false | 27 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T08:28:57.966Z | false | 17 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 20 | 2026-12-04T08:28:57.978Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8q0s67001uigd80t0hxb7j | 200 | 23 | 2026-12-04T08:28:58.015Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 47 | — | false | 27 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:28:58.569Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T08:29:00.398Z | false | 24 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8q2fsd004cigd8rgkpgwjv | 200 | — | 2026-12-04T08:29:00.398Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx8q2fsd004cigd8rgkpgwjv/results | 200 | 0 | 2026-12-04T08:29:00.398Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/experiments/cmx8q2fsd004cigd8rgkpgwjv/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/experiments/cmx8q2fsd004cigd8rgkpgwjv/events | 202 | — | — | false | 14 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T08:29:02.252Z | false | 22 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/releases?version=0.0.0-audit.probecb296cb6ab3e22be | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/releases/cmx8q2ho0004jigd8iggi0tpq/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8pm3bk002ligpcfbmvgu89/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/translations | 200 | 1 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx5q84k905i7ig4gsdddapu0/briefing/audio?lang=et | 200 | — | — | false | 124 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 26 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/narration | 200 | — | — | false | 67 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8pr0j40048igska6b75t2p/coverage | 200 | 2 | 2026-12-04T08:15:11.000Z | false | 61 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/coverage | 200 | 2 | 2026-12-04T08:15:11.000Z | false | 45 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8pe760013aighgi77d1r7l/summary | 200 | 3 | 2026-12-03T13:30:09.000Z | false | 69 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/story-summary | 200 | 3 | 2026-12-03T13:30:09.000Z | false | 51 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/feedback | 201 | — | 2026-12-04T08:29:09.243Z | false | 21 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/feature-flags | 200 | 47 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8q0s67001uigd80t0hxb7j&paired=true&online=true | 200 | 1 | 2026-12-04T08:29:09.854Z | false | 19 | pass | pass |
| GET /api/v1/admin/devices/cmx8q2edk0047igd8lj9ylxso | 200 | — | 2026-12-04T08:29:09.854Z | false | 22 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T08:29:10.460Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8q2njv004tigd8q1uuxl4j | 200 | — | 2026-12-04T08:29:10.460Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8q2edk0047igd8lj9ylxso | 200 | 1 | 2026-12-04T08:29:10.460Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8q2njv004tigd8q1uuxl4j | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T08:29:12.289Z | false | 23 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T08:29:12.289Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/broadcasts | 200 | 1 | 2026-12-04T08:29:12.289Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8q2oyp0053igd8fs0pgsw4 | 204 | — | — | — | 21 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8q27uh0005ig0g8vemnfwd | 200 | — | 2026-12-04T08:29:13.505Z | false | 28 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T08:29:13.505Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8q27uh0005ig0g8vemnfwd | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T08:29:09.243Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8q27um0007ig0gsgj2dlia | 200 | — | 2026-12-04T08:28:50.110Z | false | 24 | pass | pass |
| GET /api/v1/me/devices/cmx8q2edk0047igd8lj9ylxso/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8q2edk0047igd8lj9ylxso/log-consents | 201 | — | 2026-12-04T08:29:15.332Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx8q2edk0047igd8lj9ylxso/log-requests | 202 | — | 2026-12-04T08:29:15.953Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx8q2edk0047igd8lj9ylxso/log-requests | 200 | 1 | 2026-12-04T08:29:15.953Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/log-requests | 200 | 1 | 2026-12-04T08:29:15.953Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8q2edk0047igd8lj9ylxso/log-requests/cmx8q2rsg005nigd8libzyaat/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8q2edk0047igd8lj9ylxso/log-requests/cmx8q2rsg005nigd8libzyaat | 200 | 1 | 2026-12-04T08:29:15.953Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8q2edk0047igd8lj9ylxso/log-consents/cmx8q2rb8005jigd86veulwfu | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 29 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 47 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 47 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 69 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 50 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 59 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 419 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 18 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 15 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:29:26.839Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8q306u005wigd81m81mtt7/status | 200 | — | 2026-12-04T08:29:26.839Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T08:29:26.839Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8q306u005wigd81m81mtt7 | 200 | — | 2026-12-04T08:29:26.839Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8q306u005wigd81m81mtt7/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8q306u005wigd81m81mtt7/display-settings | 200 | 11 | — | — | 34 | pass | pass |
| GET /api/v1/devices/cmx8q306u005wigd81m81mtt7/feed | 200 | 80 | 2026-12-04T08:29:29.316Z | true | 3115 | pass | pass |
| POST /api/v1/devices/cmx8q306u005wigd81m81mtt7/events | 202 | — | — | — | 62 | pass | pass |
| POST /api/v1/devices/cmx8q306u005wigd81m81mtt7/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T08:29:33.033Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8q306u005wigd81m81mtt7/actions | 201 | — | 2026-12-04T08:29:33.633Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8q306u005wigd81m81mtt7/actions | 200 | 1 | 2026-12-04T08:29:33.633Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8q306u005wigd81m81mtt7/actions/cmx8q35fl006oigd83bp5rs12/ack | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/devices/cmx8q306u005wigd81m81mtt7/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 12 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/_MfuOUCgBqTv | 302 | — | — | — | 26 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T08:29:35.440Z | true | 51 | pass | pass |
| DELETE /api/v1/me/devices/cmx8q306u005wigd81m81mtt7 | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 316 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 306 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 314 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 109 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T08:15:11.000Z | false | 1796 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=et | 200 | 5 | — | false | 106 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=en | 200 | 5 | — | false | 94 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 211 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1132 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 55 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 188 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 241 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 38 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 40 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 378/378. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
