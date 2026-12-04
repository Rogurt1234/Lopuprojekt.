# Real backend endpoint audit (phase2-official)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 40 | — | — | 132 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 40 | — | — | 95 | pass | pass |
| GET /health/ready | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 967 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T09:01:32.000Z | false | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T09:07:00.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 76 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 209 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T09:01:32.000Z | false | 807 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 228 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T05:26:00.000Z | false | 322 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 415 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 221 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 175 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 118 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 355 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 291 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 35 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T09:07:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8rj7or00clig7s2w80y77q | 204 | — | — | — | 39 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T09:11:38.664Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T09:11:38.664Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T09:11:38.718Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8rl9su0001igz0glwezku9 | 200 | — | 2026-12-04T09:11:38.718Z | — | 21 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8rl9rc000qiggksu4q0p90 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8rlc3j000siggkm8b5tmsl | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8rlc3j000siggkm8b5tmsl | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1227 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T09:11:45.356Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T09:01:32.000Z | false | 27 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T09:11:46.561Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T09:11:46.561Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8rlfuo000wiggkwvlxb81c | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T09:11:45.025Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T09:11:45.025Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T09:07:00.000Z | false | 80 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-04T06:34:55.847Z | false | 57 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 44 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 880 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 1173 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 92 | 2026-12-04T00:00:00.000Z | false | 101 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 168 | 2026-12-04T08:48:11.000Z | false | 169 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T07:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T07:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 95 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T09:00:00.000Z | true | 334 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T09:00:00.000Z | true | 320 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 7 | 2026-12-04T09:01:32.000Z | false | 116 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 251 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 482 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T09:00:00.000Z | false | 185 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:10:00.000Z | false | 208 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T11:00:00.000Z | false | 196 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 213 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T09:01:48.000Z | false | 219 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T09:08:35.484Z | false | 1185 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 306 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 285 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T09:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T08:54:10.000Z | false | 2232 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T09:10:00.000Z | false | 7 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796375400/0/0/0.png | 200 | — | — | — | 178 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:11:56.760Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T09:11:56.760Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T09:11:56.760Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8rlnpz0016iggkvse12og3 | 200 | — | 2026-12-04T09:11:56.760Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T09:11:58.023Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx8rlop20003igz070k3mdwu/read | 200 | — | 2026-12-04T09:11:58.023Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T09:11:58.023Z | false | 18 | pass | pass · Replay strictly after Last-Event-ID 6314 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T09:11:59.777Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8rlq1s0018iggkncdfd69w | 204 | — | — | — | 440 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 193 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 56 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:12:01.000Z | — | 28 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T09:12:02.856Z | false | 63 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T09:12:03.441Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/7e799b53-18f0-4859-96c2-4d8464eca4c4 | 200 | 0 | 2026-12-04T09:12:03.432Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/cae9a58c-537e-4c85-abd1-af80e5808233 | 200 | — | 2026-12-04T09:12:02.856Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/7e799b53-18f0-4859-96c2-4d8464eca4c4/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8rlqzs0019iggk414tfwfb/home | 200 | — | 2026-12-04T09:12:03.432Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8rlqzs0019iggk414tfwfb/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8rlqzs0019iggk414tfwfb/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T09:12:08.859Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8rlqzs0019iggk414tfwfb/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8rlqzs0019iggk414tfwfb/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/7e799b53-18f0-4859-96c2-4d8464eca4c4 | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T09:12:11.992Z | false | 111 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T09:12:11.992Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8rlzh3001biggkmhtnewla | 200 | 0 | 2026-12-04T09:12:11.992Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx8rlzh3001biggkmhtnewla | 200 | — | 2026-12-04T09:12:11.992Z | false | 34 | pass | pass |
| GET /api/v1/households/cmx8rlzh3001biggkmhtnewla/space | 200 | — | 2026-12-04T09:12:11.992Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8rlzh3001biggkmhtnewla/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/members/missing | 404 | — | — | — | 14 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/lists | 201 | — | 2026-12-04T09:12:16.132Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8rlzh3001biggkmhtnewla/lists/cmx8rm2o4001diggkhg7vzr8m | 200 | — | 2026-12-04T09:12:16.132Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/lists/cmx8rm2o4001diggkhg7vzr8m/items | 201 | — | 2026-12-04T09:12:17.349Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8rlzh3001biggkmhtnewla/lists/cmx8rm2o4001diggkhg7vzr8m/items/cmx8rm3lw001figgk9m00cxvp | 200 | — | 2026-12-04T09:12:17.349Z | false | 76 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/notes | 201 | — | 2026-12-04T09:12:18.554Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8rlzh3001biggkmhtnewla/notes/cmx8rm4jd001higgkwm28yqmd | 200 | — | 2026-12-04T09:12:18.554Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/reminders | 201 | — | 2026-12-04T09:12:19.761Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8rlzh3001biggkmhtnewla/reminders/cmx8rm5gx001jiggkm98u7cl8 | 200 | — | 2026-12-04T09:12:19.761Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx8rlzh3001biggkmhtnewla/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:12:21.571Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx8rlzh3001biggkmhtnewla/devices/cmx8rm6v7001kiggky0azdzjf | 200 | — | 2026-12-04T09:12:11.992Z | false | 40 | pass | pass |
| GET /api/v1/devices/cmx8rm6v7001kiggky0azdzjf/household | 200 | — | 2026-12-04T09:12:19.761Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8rm6v7001kiggky0azdzjf/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8rm6v7001kiggky0azdzjf/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/devices/cmx8rm6v7001kiggky0azdzjf | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T09:12:25.213Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/34bca7a2-deaf-4528-aed8-dd60baa840fb | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T09:12:27.473Z | false | 1249 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 165 | pass | pass |
| PATCH /api/v1/me/calendars/connections/e248a4f0-cf7e-4aae-89e9-0061a64453d4 | 200 | — | 2026-12-04T09:12:27.473Z | false | 26 | pass | pass |
| POST /api/v1/me/calendars/connections/e248a4f0-cf7e-4aae-89e9-0061a64453d4/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/e248a4f0-cf7e-4aae-89e9-0061a64453d4 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/lists/cmx8rm2o4001diggkhg7vzr8m/items/cmx8rm3lw001figgk9m00cxvp | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/lists/cmx8rm2o4001diggkhg7vzr8m | 204 | — | — | — | 35 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/notes/cmx8rm4jd001higgkwm28yqmd | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla/reminders/cmx8rm5gx001jiggkm98u7cl8 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8rlzh3001biggkmhtnewla | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 61 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 52 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 48 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 44 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 91 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T09:05:01.289Z | false | 1231 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 48 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 45 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T09:12:39.113Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/819f344a-5313-43c0-8515-897025cb089a | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T09:12:40.932Z | false | 24 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T09:12:40.932Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8rmlt00020iggk4wshjnoe/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8rl7nl000oiggk7fuymvio | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-145d4ef773e4daa78a77 | 200 | 1 | 2026-12-04T09:12:36.098Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8rmi2p0004igz05bxas6yk | 200 | — | 2026-12-04T09:12:36.098Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx8rmi2p0004igz05bxas6yk | 200 | — | 2026-12-04T09:12:36.098Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 82 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T09:11:54.262Z | false | 359 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T09:01:37.926Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T09:12:40.017Z | false | 32 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T09:12:43.951Z | false | 27 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 22 | 2026-12-04T09:12:43.966Z | false | 28 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8rl7nl000oiggk7fuymvio | 200 | 23 | 2026-12-04T09:12:44.002Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 48 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:12:44.543Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T09:12:46.371Z | false | 29 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8rmq030033iggkugp328yj | 200 | — | 2026-12-04T09:12:46.371Z | false | 27 | pass | pass |
| GET /api/v1/admin/experiments/cmx8rmq030033iggkugp328yj/results | 200 | 0 | 2026-12-04T09:12:46.371Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/me/experiments/cmx8rmq030033iggkugp328yj/events | 202 | — | — | false | 19 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8rmolb002yiggkt5mj180d/experiments | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/experiments/cmx8rmq030033iggkugp328yj/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T09:12:48.198Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8rmolb002yiggkt5mj180d/releases?version=0.0.0-audit.probe66b1839b85415add | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/releases/cmx8rmruz003aiggk8w4l9hd8/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8rj7or00clig7s2w80y77q/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/translations | 200 | 1 | — | false | 28 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8rl10w000iiggkquu8czgq/briefing/audio?lang=et | 200 | — | — | false | 92 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 24 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/narration | 200 | — | — | false | 43 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8rl10w000iiggkquu8czgq/coverage | 200 | 2 | 2026-12-03T09:55:13.000Z | false | 59 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/coverage | 200 | 2 | 2026-12-03T09:55:13.000Z | false | 50 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8qtl5i00jmig7weiwfhmdp/summary | 200 | 2 | 2026-12-04T08:22:12.000Z | false | 58 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/story-summary | 200 | 2 | 2026-12-04T08:22:12.000Z | false | 46 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T09:10:11.935Z | false | 9 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/devices/cmx8rmolb002yiggkt5mj180d/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/feedback | 201 | — | 2026-12-04T09:12:54.862Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8rmolb002yiggkt5mj180d/feature-flags | 200 | 48 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8rl7nl000oiggk7fuymvio&paired=true&online=true | 200 | 1 | 2026-12-04T09:12:55.461Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx8rmolb002yiggkt5mj180d | 200 | — | 2026-12-04T09:12:55.461Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T09:12:56.075Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8rmxhm003kiggkyc9wupak | 200 | — | 2026-12-04T09:12:56.075Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8rmolb002yiggkt5mj180d | 200 | 1 | 2026-12-04T09:12:56.075Z | false | 12 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8rmxhm003kiggkyc9wupak | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T09:12:57.889Z | false | 31 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T09:12:57.889Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx8rmolb002yiggkt5mj180d/broadcasts | 200 | 1 | 2026-12-04T09:12:57.889Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8rmyw0003uiggk99mt6abh | 204 | — | — | — | 23 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8rmi2v0005igz02u2fd6vg | 200 | — | 2026-12-04T09:12:59.096Z | false | 30 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T09:12:59.096Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8rmi2v0005igz02u2fd6vg | 204 | — | — | — | 19 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T09:12:54.862Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8rmi2z0007igz0nox6jtyv | 200 | — | 2026-12-04T09:12:36.108Z | false | 560 | pass | pass |
| GET /api/v1/me/devices/cmx8rmolb002yiggkt5mj180d/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8rmolb002yiggkt5mj180d/log-consents | 201 | — | 2026-12-04T09:13:00.902Z | false | 38 | pass | pass |
| POST /api/v1/admin/devices/cmx8rmolb002yiggkt5mj180d/log-requests | 202 | — | 2026-12-04T09:13:01.605Z | false | 114 | pass | pass |
| GET /api/v1/admin/devices/cmx8rmolb002yiggkt5mj180d/log-requests | 200 | 1 | 2026-12-04T09:13:01.605Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8rmolb002yiggkt5mj180d/log-requests | 200 | 1 | 2026-12-04T09:13:01.605Z | false | 135 | pass | pass |
| POST /api/v1/devices/cmx8rmolb002yiggkt5mj180d/log-requests/cmx8rn1r8004eiggkebc526fi/result | 200 | — | — | false | 16 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8rmolb002yiggkt5mj180d/log-requests/cmx8rn1r8004eiggkebc526fi | 200 | 1 | 2026-12-04T09:13:01.605Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx8rmolb002yiggkt5mj180d/log-consents/cmx8rn17p004aiggku5idnqnv | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 28 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 49 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 13 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 24 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 67 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 412 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T09:13:12.390Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx8rna2u004niggkdk5voraj/status | 200 | — | 2026-12-04T09:13:12.390Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T09:13:12.390Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8rna2u004niggkdk5voraj | 200 | — | 2026-12-04T09:13:12.390Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8rna2u004niggkdk5voraj/display-settings | 200 | 11 | — | — | 37 | pass | pass |
| PUT /api/v1/devices/cmx8rna2u004niggkdk5voraj/display-settings | 200 | 11 | — | — | 29 | pass | pass |
| GET /api/v1/devices/cmx8rna2u004niggkdk5voraj/feed | 200 | 80 | 2026-12-04T09:13:14.849Z | false | 2979 | pass | pass |
| POST /api/v1/devices/cmx8rna2u004niggkdk5voraj/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmx8rna2u004niggkdk5voraj/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T09:13:18.431Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8rna2u004niggkdk5voraj/actions | 201 | — | 2026-12-04T09:13:19.038Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8rna2u004niggkdk5voraj/actions | 200 | 1 | 2026-12-04T09:13:19.038Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8rna2u004niggkdk5voraj/actions/cmx8rnf7i005diggkljcw4m31/ack | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/devices/cmx8rna2u004niggkdk5voraj/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 15 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/KLFwO65DwfIP | 302 | — | — | — | 29 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T09:13:20.850Z | false | 48 | pass | pass |
| DELETE /api/v1/me/devices/cmx8rna2u004niggkdk5voraj | 204 | — | — | — | 27 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 285 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 281 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 305 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 119 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T09:01:32.000Z | false | 1978 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=et | 200 | 5 | — | false | 85 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=en | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 214 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 234 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 192 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 230 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 296 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 953 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 1322 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1377 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 244 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 229 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 179 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 37 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 51 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 379/379. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
