# Real backend endpoint audit (phase1-analytics-compiled)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 33 | — | — | 104 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 33 | — | — | 112 | pass | pass |
| GET /health/ready | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 1657 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 17 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 42 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 832 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 210 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 305 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 12 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 230 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 103 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 117 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 377 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 300 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 32 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T01:18:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8av7fu002big1wbavxp2ph | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T01:34:20.746Z | — | 16 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T01:34:20.746Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T01:34:20.804Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8b96kk0001igsox6554ykj | 200 | — | 2026-12-04T01:34:20.804Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8b96iy0018igjwpmm1vppa | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8b98uz001aigjw6ff1viu1 | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8b98uz001aigjw6ff1viu1 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 945 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T01:34:27.141Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T01:11:50.000Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T01:34:28.350Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T01:34:28.350Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8b9ce6001eigjw4ffdd0w0 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T01:34:25.012Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T01:34:25.012Z | false | 20 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 28 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T01:18:00.000Z | false | 77 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 700 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 2449 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2548 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 13 | 2026-12-03T22:45:20.000Z | false | 975 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 64 | 2026-12-04T00:00:00.000Z | false | 1549 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | false | 153 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T00:55:00.000Z | false | 107 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T00:45:00.000Z | false | 71 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 95 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T01:30:00.000Z | true | 301 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T01:30:00.000Z | true | 311 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T00:13:24.000Z | false | 93 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 494 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T01:20:00.000Z | false | 169 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:30:00.000Z | false | 197 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T03:30:00.000Z | false | 183 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 212 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T01:24:35.000Z | false | 197 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | true | 2414 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T01:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T01:02:59.000Z | false | 1741 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796347800/0/0/0.png | 200 | — | — | — | 186 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:34:44.486Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T01:34:44.486Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T01:34:44.486Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8b9oue001rigjwzjrbamu0 | 200 | — | 2026-12-04T01:34:44.486Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T01:34:45.745Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8b9ptd0003igsox5lbdts2/read | 200 | — | 2026-12-04T01:34:45.745Z | — | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T01:34:45.745Z | false | 16 | pass | pass · Replay strictly after Last-Event-ID 5737 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:34:47.505Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8b9r69001tigjw2zkn5cy0 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:34:48.713Z | — | 29 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 21 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T01:34:50.552Z | false | 47 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T01:34:51.149Z | false | 38 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/f6bd628d-f845-4383-a29b-56300fa6828a | 200 | 0 | 2026-12-04T01:34:51.139Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/619da9e1-c5e6-4593-aa92-addf3992a14c | 200 | — | 2026-12-04T01:34:50.552Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/f6bd628d-f845-4383-a29b-56300fa6828a/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8b9s3s001uigjw4dd9l9v4/home | 200 | — | 2026-12-04T01:34:51.139Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8b9s3s001uigjw4dd9l9v4/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8b9s3s001uigjw4dd9l9v4/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T01:34:56.570Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8b9s3s001uigjw4dd9l9v4/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8b9s3s001uigjw4dd9l9v4/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/f6bd628d-f845-4383-a29b-56300fa6828a | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T01:34:59.583Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T01:34:59.583Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8ba0hr001wigjwv79pg604 | 200 | 0 | 2026-12-04T01:34:59.583Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx8ba0hr001wigjwv79pg604 | 200 | — | 2026-12-04T01:34:59.583Z | false | 175 | pass | pass |
| GET /api/v1/households/cmx8ba0hr001wigjwv79pg604/space | 200 | — | 2026-12-04T01:34:59.583Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8ba0hr001wigjwv79pg604/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/lists | 201 | — | 2026-12-04T01:35:03.847Z | false | 55 | pass | pass |
| PATCH /api/v1/households/cmx8ba0hr001wigjwv79pg604/lists/cmx8ba3s6001yigjwscxvc4j7 | 200 | — | 2026-12-04T01:35:03.847Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/lists/cmx8ba3s6001yigjwscxvc4j7/items | 201 | — | 2026-12-04T01:35:05.039Z | false | 39 | pass | pass |
| PATCH /api/v1/households/cmx8ba0hr001wigjwv79pg604/lists/cmx8ba3s6001yigjwscxvc4j7/items/cmx8ba4pa0020igjwuvmzgdt7 | 200 | — | 2026-12-04T01:35:05.039Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/notes | 201 | — | 2026-12-04T01:35:06.231Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8ba0hr001wigjwv79pg604/notes/cmx8ba5me0022igjw1wm0xu8r | 200 | — | 2026-12-04T01:35:06.231Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/reminders | 201 | — | 2026-12-04T01:35:07.438Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8ba0hr001wigjwv79pg604/reminders/cmx8ba6jy0024igjwl2os9d1y | 200 | — | 2026-12-04T01:35:07.438Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8ba0hr001wigjwv79pg604/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:35:09.245Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx8ba0hr001wigjwv79pg604/devices/cmx8ba7y50025igjwi9i4isnm | 200 | — | 2026-12-04T01:34:59.583Z | false | 35 | pass | pass |
| GET /api/v1/devices/cmx8ba7y50025igjwi9i4isnm/household | 200 | — | 2026-12-04T01:35:07.438Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8ba7y50025igjwi9i4isnm/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8ba7y50025igjwi9i4isnm/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/devices/cmx8ba7y50025igjwi9i4isnm | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T01:35:12.882Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/427f9423-82fa-4e34-846f-28ee7e94161a | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T01:35:14.135Z | false | 246 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 166 | pass | pass |
| PATCH /api/v1/me/calendars/connections/b5b87919-295b-444d-9486-e2f0747c249f | 200 | — | 2026-12-04T01:35:14.135Z | false | 32 | pass | pass |
| POST /api/v1/me/calendars/connections/b5b87919-295b-444d-9486-e2f0747c249f/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/b5b87919-295b-444d-9486-e2f0747c249f | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/lists/cmx8ba3s6001yigjwscxvc4j7/items/cmx8ba4pa0020igjwuvmzgdt7 | 204 | — | — | — | 43 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/lists/cmx8ba3s6001yigjwscxvc4j7 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/notes/cmx8ba5me0022igjw1wm0xu8r | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604/reminders/cmx8ba6jy0024igjwl2os9d1y | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8ba0hr001wigjwv79pg604 | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 44 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 42 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 83 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T01:05:00.464Z | false | 1082 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 37 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T01:35:24.533Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T01:35:24.533Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8bajqt002figjwdl1b5744/label | 200 | — | — | false | 20 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8b94fw0016igjw85au1v0k | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-f7b92408ee5f44ef82ea | 200 | 1 | 2026-12-04T01:35:22.735Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8baicv0004igsowh0l164o | 200 | — | 2026-12-04T01:35:22.735Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/users/cmx8baicv0004igsowh0l164o | 200 | — | 2026-12-04T01:35:22.735Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 78 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T01:34:43.225Z | false | 200 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T01:30:23.748Z | false | 18 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 32 | 2026-12-04T01:35:25.013Z | false | 24 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T01:35:27.558Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 9 | 2026-12-04T01:35:27.571Z | false | 24 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8b94fw0016igjw85au1v0k | 200 | 20 | 2026-12-04T01:35:27.603Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 37 | — | false | 18 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:35:28.157Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/analytics-settings | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/feedback | 201 | — | 2026-12-04T01:35:30.585Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/feature-flags | 200 | 37 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8b94fw0016igjw85au1v0k&paired=true&online=true | 200 | 1 | 2026-12-04T01:35:31.181Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx8bamjh003digjwa3gnkxaf | 200 | — | 2026-12-04T01:35:31.181Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T01:35:31.805Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8bapcs003nigjwz4k8de07 | 200 | — | 2026-12-04T01:35:31.805Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8bamjh003digjwa3gnkxaf | 200 | 1 | 2026-12-04T01:35:31.805Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8bapcs003nigjwz4k8de07 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T01:35:33.636Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T01:35:33.636Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/broadcasts | 200 | 1 | 2026-12-04T01:35:33.636Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8baqrn003xigjws2tnhjrk | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8baid10005igso6nou4g68 | 200 | — | 2026-12-04T01:35:34.853Z | false | 30 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T01:35:34.853Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8baid10005igso6nou4g68 | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T01:35:30.585Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8baid70007igso9m3y7wd9 | 200 | — | 2026-12-04T01:35:22.747Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx8bamjh003digjwa3gnkxaf/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8bamjh003digjwa3gnkxaf/log-consents | 201 | — | 2026-12-04T01:35:36.667Z | false | 13 | pass | pass |
| POST /api/v1/admin/devices/cmx8bamjh003digjwa3gnkxaf/log-requests | 202 | — | 2026-12-04T01:35:37.281Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx8bamjh003digjwa3gnkxaf/log-requests | 200 | 1 | 2026-12-04T01:35:37.281Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/log-requests | 200 | 1 | 2026-12-04T01:35:37.281Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8bamjh003digjwa3gnkxaf/log-requests/cmx8batkx004higjwp6xwjo2w/result | 200 | — | — | false | 14 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8bamjh003digjwa3gnkxaf/log-requests/cmx8batkx004higjwp6xwjo2w | 200 | 1 | 2026-12-04T01:35:37.281Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8bamjh003digjwa3gnkxaf/log-consents/cmx8bat3v004digjwo8rbzjmr | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 45 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 35 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 66 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 34 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 349 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 16 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 15 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:35:48.155Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/status | 200 | — | 2026-12-04T01:35:48.155Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T01:35:48.155Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8bb1yz004qigjwwqldx6x9 | 200 | — | 2026-12-04T01:35:48.155Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/display-settings | 200 | 11 | — | — | 30 | pass | pass |
| GET /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/feed | 200 | 80 | 2026-12-04T01:35:50.612Z | false | 3023 | pass | pass |
| POST /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/events | 202 | — | — | — | 48 | pass | pass |
| POST /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T01:35:54.248Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/actions | 201 | — | 2026-12-04T01:35:54.856Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/actions | 200 | 1 | 2026-12-04T01:35:54.856Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/actions/cmx8bb753005iigjw5krbv8ka/ack | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8bb1yz004qigjwwqldx6x9/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 12 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/v8l965uuiqQB | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T01:35:56.670Z | false | 46 | pass | pass |
| DELETE /api/v1/me/devices/cmx8bb1yz004qigjwwqldx6x9 | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 292 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 304 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 296 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 87 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T01:18:00.000Z | false | 1751 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 106 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 90 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 218 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1397 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 945 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 408 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 232 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 23 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 28 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 343/343. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
