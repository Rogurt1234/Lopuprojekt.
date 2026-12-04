# Real backend endpoint audit (phase1-quality-qualified)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 31 | — | — | 86 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 31 | — | — | 57 | pass | pass |
| GET /health/ready | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 888 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 4 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T00:06:25.000Z | false | 13 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T00:22:43.000Z | false | 19 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 11 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 28 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T00:06:25.000Z | false | 740 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 185 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 276 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 12 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 3 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 366 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 210 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 86 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 106 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 333 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 295 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 19 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T00:22:43.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx895lkf0023ig1g5t1jj1qp | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T00:43:59.318Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T00:43:59.318Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T00:43:59.366Z | false | 6 | pass | pass |
| PATCH /api/v1/me/notifications/cmx89gf7q0001ig0g4jx2e17g | 200 | — | 2026-12-04T00:43:59.366Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx89gf6e009gigkctnhs7i5h | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| PUT /api/v1/me/portfolio/cmx89ghit009sigkcocj6fwte | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx89ghit009sigkcocj6fwte | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 907 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T00:44:05.718Z | — | 8 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T00:15:33.000Z | false | 21 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T00:44:06.916Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T00:44:06.916Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx89gl1g009xigkcrz34dy4d | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T00:44:05.512Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T00:44:05.512Z | false | 15 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 11 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 23 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T00:22:43.000Z | false | 77 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 40 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 1695 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1729 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T22:45:20.000Z | false | 889 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 64 | 2026-12-04T00:00:00.000Z | false | 1418 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 166 | 2026-12-03T19:20:58.000Z | false | 872 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T23:55:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T23:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 92 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T00:30:00.000Z | true | 295 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T00:30:00.000Z | true | 314 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T00:13:24.000Z | false | 92 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 505 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T00:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:40:00.000Z | false | 174 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T02:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 214 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T00:31:31.000Z | false | 8 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 1225 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T00:00:00.000Z | true | 20 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 20 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T23:56:00.000Z | false | 1654 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T00:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796344800/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:44:19.121Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T00:44:19.121Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T00:44:19.121Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx89gugh00a9igkcmv5cev8u | 200 | — | 2026-12-04T00:44:19.121Z | — | 16 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T00:44:20.398Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx89gvfx0003ig0ghj4hazok/read | 200 | — | 2026-12-04T00:44:20.398Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T00:44:20.398Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 5563 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 58 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T00:44:22.157Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx89gwst00acigkc9jire1g4 | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:44:23.375Z | — | 22 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T00:44:25.208Z | false | 41 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T00:44:25.809Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/6db00085-1d19-436a-adeb-8fdda9f2cfbb | 200 | 0 | 2026-12-04T00:44:25.799Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/22c3ecf1-a970-4e05-8fb5-14850b1ca62d | 200 | — | 2026-12-04T00:44:25.208Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/6db00085-1d19-436a-adeb-8fdda9f2cfbb/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx89gxqn00adigkccpcxx0hr/home | 200 | — | 2026-12-04T00:44:25.799Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx89gxqn00adigkccpcxx0hr/home/actions | 409 | — | — | — | 47 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx89gxqn00adigkccpcxx0hr/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T00:44:31.214Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx89gxqn00adigkccpcxx0hr/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx89gxqn00adigkccpcxx0hr/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/6db00085-1d19-436a-adeb-8fdda9f2cfbb | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T00:44:34.249Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T00:44:34.249Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx89h64o00aiigkcqbg6x3qu | 200 | 0 | 2026-12-04T00:44:34.249Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx89h64o00aiigkcqbg6x3qu | 200 | — | 2026-12-04T00:44:34.249Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/space | 200 | — | 2026-12-04T00:44:34.249Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/lists | 201 | — | 2026-12-04T00:44:38.468Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/lists/cmx89h9dw00aligkcsnmd39w9 | 200 | — | 2026-12-04T00:44:38.468Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/lists/cmx89h9dw00aligkcsnmd39w9/items | 201 | — | 2026-12-04T00:44:39.678Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/lists/cmx89h9dw00aligkcsnmd39w9/items/cmx89habi00anigkcubb98vby | 200 | — | 2026-12-04T00:44:39.678Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/notes | 201 | — | 2026-12-04T00:44:40.898Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/notes/cmx89hb9e00aqigkcuk09uxg4 | 200 | — | 2026-12-04T00:44:40.898Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/reminders | 201 | — | 2026-12-04T00:44:42.107Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/reminders/cmx89hc6z00asigkc0bz62mvb | 200 | — | 2026-12-04T00:44:42.107Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:44:43.919Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/devices/cmx89hdlb00atigkckrsqbe18 | 200 | — | 2026-12-04T00:44:34.249Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx89hdlb00atigkckrsqbe18/household | 200 | — | 2026-12-04T00:44:42.107Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx89hdlb00atigkckrsqbe18/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx89hdlb00atigkckrsqbe18/household/actions | 200 | — | — | false | 35 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/devices/cmx89hdlb00atigkckrsqbe18 | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 3 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 3 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T00:44:47.541Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/b3ca50c8-0658-4c67-af55-8c957e686b13 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T00:44:48.894Z | false | 412 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 240 | pass | pass |
| PATCH /api/v1/me/calendars/connections/077297f6-007d-4f77-acb8-fe4acefeb939 | 200 | — | 2026-12-04T00:44:48.894Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/077297f6-007d-4f77-acb8-fe4acefeb939/events | 503 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 3 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 10 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 3 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/077297f6-007d-4f77-acb8-fe4acefeb939 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/lists/cmx89h9dw00aligkcsnmd39w9/items/cmx89habi00anigkcubb98vby | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/lists/cmx89h9dw00aligkcsnmd39w9 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/notes/cmx89hb9e00aqigkcuk09uxg4 | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu/reminders/cmx89hc6z00asigkc0bz62mvb | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx89h64o00aiigkcqbg6x3qu | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 39 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 37 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 36 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 96 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T00:05:01.109Z | false | 1055 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 36 | — | false | 4 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx89gd2j009eigkcthxsxiwq | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-dcbd070b18d9836f356b | 200 | 1 | 2026-12-04T00:44:57.443Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx89ho0y0004ig0givie65l6 | 200 | — | 2026-12-04T00:44:57.443Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx89ho0y0004ig0givie65l6 | 200 | — | 2026-12-04T00:44:57.443Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 75 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T00:44:17.363Z | false | 186 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T00:39:18.357Z | false | 12 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 31 | 2026-12-04T00:44:55.015Z | false | 23 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T00:44:59.854Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 5 | 2026-12-04T00:44:59.868Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx89gd2j009eigkcthxsxiwq | 200 | 17 | 2026-12-04T00:44:59.903Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 18 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 94 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:45:00.535Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx89hqeu00cjigkcwna7c1h7/feature-flags | 200 | 36 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx89hqeu00cjigkcwna7c1h7/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx89gd2j009eigkcthxsxiwq&paired=true&online=true | 200 | 1 | 2026-12-04T00:45:02.265Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx89hqeu00cjigkcwna7c1h7 | 200 | — | 2026-12-04T00:45:02.265Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T00:45:02.875Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx89hs7v00crigkca5235bmp | 200 | — | 2026-12-04T00:45:02.875Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx89hqeu00cjigkcwna7c1h7 | 200 | 1 | 2026-12-04T00:45:02.875Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx89hs7v00crigkca5235bmp | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T00:45:04.711Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T00:45:04.711Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx89hqeu00cjigkcwna7c1h7/broadcasts | 200 | 1 | 2026-12-04T00:45:04.711Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx89htmv00d1igkczdxiy6le | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx89ho150005ig0gun4igqrz | 200 | — | 2026-12-04T00:45:05.925Z | false | 25 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T00:45:05.925Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx89ho150005ig0gun4igqrz | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 1 | 2026-12-04T00:44:57.455Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx89ho1b0007ig0g9veesrrv | 200 | — | 2026-12-04T00:44:57.455Z | false | 20 | pass | pass |
| GET /api/v1/me/devices/cmx89hqeu00cjigkcwna7c1h7/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx89hqeu00cjigkcwna7c1h7/log-consents | 201 | — | 2026-12-04T00:45:07.728Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx89hqeu00cjigkcwna7c1h7/log-requests | 202 | — | 2026-12-04T00:45:08.352Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx89hqeu00cjigkcwna7c1h7/log-requests | 200 | 1 | 2026-12-04T00:45:08.352Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx89hqeu00cjigkcwna7c1h7/log-requests | 200 | 1 | 2026-12-04T00:45:08.352Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx89hqeu00cjigkcwna7c1h7/log-requests/cmx89hwfz00dmigkc5llmh1sd/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx89hqeu00cjigkcwna7c1h7/log-requests/cmx89hwfz00dmigkc5llmh1sd | 200 | 1 | 2026-12-04T00:45:08.352Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx89hqeu00cjigkcwna7c1h7/log-consents/cmx89hvyo00diigkcq5j43tlj | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 32 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 39 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 47 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 66 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 354 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 12 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T00:45:19.212Z | — | 25 | pass | pass |
| GET /api/v1/devices/cmx89i4to00dxigkct3oemryg/status | 200 | — | 2026-12-04T00:45:19.212Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T00:45:19.212Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx89i4to00dxigkct3oemryg | 200 | — | 2026-12-04T00:45:19.212Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx89i4to00dxigkct3oemryg/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx89i4to00dxigkct3oemryg/display-settings | 200 | 11 | — | — | 28 | pass | pass |
| GET /api/v1/devices/cmx89i4to00dxigkct3oemryg/feed | 200 | 80 | 2026-12-04T00:45:21.663Z | false | 3171 | pass | pass |
| POST /api/v1/devices/cmx89i4to00dxigkct3oemryg/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmx89i4to00dxigkct3oemryg/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T00:45:25.443Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx89i4to00dxigkct3oemryg/actions | 201 | — | 2026-12-04T00:45:26.045Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx89i4to00dxigkct3oemryg/actions | 200 | 1 | 2026-12-04T00:45:26.045Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx89i4to00dxigkct3oemryg/actions/cmx89ia3g00ehigkc10emnpvx/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx89i4to00dxigkct3oemryg/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 15 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/i5aBJEOth9WH | 302 | — | — | — | 23 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T00:45:27.854Z | false | 40 | pass | pass |
| DELETE /api/v1/me/devices/cmx89i4to00dxigkct3oemryg | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 300 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 275 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 286 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 93 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/events | 200 | 99 | 2026-12-04T00:06:25.000Z | false | 1728 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 98 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 95 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 209 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 228 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1512 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 953 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 404 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 225 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 24 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 53 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 332/332. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
