# Real backend endpoint audit (frontend-ready-stored-layer-source-retry)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 264 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 202 | pass | pass |
| GET /health/ready | 200 | — | — | — | 41 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 274 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 6 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T20:11:55.770Z | false | 20 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T19:54:00.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T20:09:20.000Z | false | 31 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 13 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 141 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 25 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T19:28:06.000Z | false | 78 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 260 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 313 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 307 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 284 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 27 | — | false | 162 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 318 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 411 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 324 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 58 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T20:09:20.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9f44pw00u6igbkssevsxxr | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T20:12:08.807Z | — | 18 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T20:12:08.807Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T20:12:08.915Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9f6onn0001ig3gmpo8pw5x | 200 | — | 2026-12-04T20:12:08.915Z | — | 38 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9f6okn010tigbkx1kvp2ma | 204 | — | — | — | 84 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9f6qwj010wigbkurna7vam | 200 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9f6qwj010wigbkurna7vam | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 283 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 22 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T20:12:14.862Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T20:05:00.000Z | false | 27 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T20:12:16.066Z | — | 21 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T20:12:16.066Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9f6u690111igbkbktxj3kk | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T20:12:15.041Z | — | 21 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T20:12:15.041Z | false | 31 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 25 | pass | pass |
| GET /live | 200 | — | — | — | 3 | pass | pass |
| GET /ready | 200 | — | — | — | 38 | pass | pass |
| GET /metrics | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T20:09:20.000Z | false | 92 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 44 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 38 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 120 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 61 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 118 | 2026-12-04T00:00:00.000Z | false | 109 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 302 | 2026-12-04T19:40:04.000Z | false | 411 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 20 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 17 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 32 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T18:55:00.000Z | false | 17 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T18:45:00.000Z | false | 13 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 335 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T20:00:00.000Z | true | 595 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T20:00:00.000Z | true | 554 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T19:50:57.000Z | false | 202 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 490 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 13 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T20:00:00.000Z | false | 241 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:10:00.000Z | false | 234 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T22:00:00.000Z | false | 230 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 231 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T20:02:17.000Z | false | 382 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T18:54:34.447Z | true | 317 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T20:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:54:44.000Z | false | 84 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T20:10:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796415000/0/0/0.png | 200 | — | — | — | 177 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:12:22.078Z | — | 24 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T20:12:22.078Z | false | 12 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T20:12:22.078Z | — | 21 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9f6yt9011cigbkuzj7u728 | 200 | — | 2026-12-04T20:12:22.078Z | — | 19 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T20:12:23.348Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9f6zsk0003ig3gqmrjys3e/read | 200 | — | 2026-12-04T20:12:23.348Z | — | 32 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T20:12:23.348Z | false | 33 | pass | pass · Replay strictly after Last-Event-ID 8829 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 86 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:12:25.229Z | — | 154 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9f718s011figbk3b2y2ewi | 204 | — | — | — | 133 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 27 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:12:26.319Z | — | 46 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T20:12:28.185Z | false | 75 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T20:12:28.789Z | false | 69 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/27bf25ab-050b-4ef0-854a-529b2d305b9b | 200 | 0 | 2026-12-04T20:12:28.771Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/8fe5ae77-3e11-40d4-b053-7bdf73ac7a2d | 200 | — | 2026-12-04T20:12:28.185Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 55 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/27bf25ab-050b-4ef0-854a-529b2d305b9b/switch | 409 | — | — | — | 53 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 31 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 28 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9f7232011gigbkp1aukluk/home | 200 | — | 2026-12-04T20:12:28.771Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9f7232011gigbkp1aukluk/home/actions | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9f7232011gigbkp1aukluk/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T20:12:34.205Z | false | 18 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9f7232011gigbkp1aukluk/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9f7232011gigbkp1aukluk/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/27bf25ab-050b-4ef0-854a-529b2d305b9b | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T20:12:37.238Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T20:12:37.238Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9f7aie011ligbkna8g8ezf | 200 | 0 | 2026-12-04T20:12:37.238Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx9f7aie011ligbkna8g8ezf | 200 | — | 2026-12-04T20:12:37.238Z | false | 55 | pass | pass |
| GET /api/v1/households/cmx9f7aie011ligbkna8g8ezf/space | 200 | — | 2026-12-04T20:12:37.238Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9f7aie011ligbkna8g8ezf/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/invites/missing | 204 | — | — | — | 22 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/lists | 201 | — | 2026-12-04T20:12:41.480Z | false | 53 | pass | pass |
| PATCH /api/v1/households/cmx9f7aie011ligbkna8g8ezf/lists/cmx9f7ds8011oigbkutjaig3x | 200 | — | 2026-12-04T20:12:41.480Z | false | 57 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/lists/cmx9f7ds8011oigbkutjaig3x/items | 201 | — | 2026-12-04T20:12:42.700Z | false | 73 | pass | pass |
| PATCH /api/v1/households/cmx9f7aie011ligbkna8g8ezf/lists/cmx9f7ds8011oigbkutjaig3x/items/cmx9f7eq3011qigbk32hjwahb | 200 | — | 2026-12-04T20:12:42.700Z | false | 53 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/notes | 201 | — | 2026-12-04T20:12:43.904Z | false | 58 | pass | pass |
| PATCH /api/v1/households/cmx9f7aie011ligbkna8g8ezf/notes/cmx9f7fnk011sigbkwnwvl24p | 200 | — | 2026-12-04T20:12:43.904Z | false | 62 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/reminders | 201 | — | 2026-12-04T20:12:45.116Z | false | 69 | pass | pass |
| PATCH /api/v1/households/cmx9f7aie011ligbkna8g8ezf/reminders/cmx9f7gl8011vigbkmj418qnd | 200 | — | 2026-12-04T20:12:45.116Z | false | 62 | pass | pass |
| POST /api/v1/households/cmx9f7aie011ligbkna8g8ezf/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:12:46.935Z | — | 30 | pass | pass |
| PUT /api/v1/households/cmx9f7aie011ligbkna8g8ezf/devices/cmx9f7hzq011wigbkrwdrtcvn | 200 | — | 2026-12-04T20:12:37.238Z | false | 64 | pass | pass |
| GET /api/v1/devices/cmx9f7hzq011wigbkrwdrtcvn/household | 200 | — | 2026-12-04T20:12:45.116Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9f7hzq011wigbkrwdrtcvn/agenda | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9f7hzq011wigbkrwdrtcvn/household/actions | 200 | — | — | false | 61 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/devices/cmx9f7hzq011wigbkrwdrtcvn | 204 | — | — | — | 111 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 16 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T20:12:50.575Z | false | 59 | pass | pass |
| DELETE /api/v1/me/parcels/71b7bcce-3bd7-4588-9b57-24975d891422 | 204 | — | — | — | 43 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T20:12:51.794Z | false | 355 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 302 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0bb325b0-329f-4c21-8481-a985a6820cd9 | 200 | — | 2026-12-04T20:12:51.794Z | false | 50 | pass | pass |
| POST /api/v1/me/calendars/connections/0bb325b0-329f-4c21-8481-a985a6820cd9/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0bb325b0-329f-4c21-8481-a985a6820cd9 | 204 | — | — | — | 48 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/lists/cmx9f7ds8011oigbkutjaig3x/items/cmx9f7eq3011qigbk32hjwahb | 204 | — | — | — | 41 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/lists/cmx9f7ds8011oigbkutjaig3x | 204 | — | — | — | 44 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/notes/cmx9f7fnk011sigbkwnwvl24p | 204 | — | — | — | 38 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf/reminders/cmx9f7gl8011vigbkmj418qnd | 204 | — | — | — | 43 | pass | pass |
| DELETE /api/v1/households/cmx9f7aie011ligbkna8g8ezf | 204 | — | — | — | 44 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 92 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 106 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 88 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 152 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T20:05:01.197Z | false | 1395 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 39 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 302 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 14 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 14 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 246 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 16 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 31 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 175 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 18 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 125 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 47 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T20:13:04.283Z | false | 36 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/f2798565-2a0d-498e-8c4a-6b5c7171e3ed | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T20:13:06.105Z | false | 23 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T20:13:06.105Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9f7ws9012rigbk1uv5qjx2/label | 200 | — | — | false | 34 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 40 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9f6mhi010rigbk8ypp9y8q | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-385e7247e57d636b402a | 200 | 1 | 2026-12-04T20:13:01.481Z | false | 45 | pass | pass |
| PATCH /api/v1/admin/users/cmx9f7t7t0004ig3g7dddlwpl | 200 | — | 2026-12-04T20:13:01.481Z | false | 45 | pass | pass |
| PATCH /api/v1/admin/users/cmx9f7t7t0004ig3g7dddlwpl | 200 | — | 2026-12-04T20:13:01.481Z | false | 29 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 101 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T20:12:21.302Z | false | 586 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T20:00:00.555Z | false | 31 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 25 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T20:13:05.034Z | false | 45 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T20:13:09.291Z | false | 33 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 42 | 2026-12-04T20:13:09.322Z | false | 74 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9f6mhi010rigbk8ypp9y8q | 200 | 23 | 2026-12-04T20:13:09.438Z | false | 80 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 72 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 28 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:13:09.892Z | — | 46 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T20:13:11.728Z | false | 46 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9f814f013vigbkhlow054s | 200 | — | 2026-12-04T20:13:11.728Z | false | 42 | pass | pass |
| GET /api/v1/admin/experiments/cmx9f814f013vigbkhlow054s/results | 200 | 0 | 2026-12-04T20:13:11.728Z | false | 52 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 44 | pass | pass |
| POST /api/v1/me/experiments/cmx9f814f013vigbkhlow054s/events | 202 | — | — | false | 23 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/experiments | 200 | 0 | — | false | 22 | pass | pass |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/experiments/cmx9f814f013vigbkhlow054s/events | 202 | — | — | false | 23 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T20:13:13.586Z | false | 46 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/releases?version=0.0.0-audit.probeaafe055570216744 | 200 | 0 | — | false | 40 | pass | pass |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/releases/cmx9f82zo0142igbkxkqv8xj1/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9f43n500tyigbka14h5huu/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/translations | 200 | 1 | — | false | 48 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9d62u60060ig60hb8b6a2m/briefing/audio?lang=et | 200 | — | — | false | 97 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 80 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/narration | 200 | — | — | false | 119 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9elep5005figbkpivssjjq/coverage | 200 | 2 | 2026-12-04T19:50:57.000Z | false | 50 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/coverage | 200 | 2 | 2026-12-04T19:50:57.000Z | false | 41 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 40 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 43 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T20:10:02.156Z | false | 23 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T20:03:36.908Z | false | 41 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 16 | 2026-12-04T20:03:36.943Z | false | 61 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T20:13:18.394Z | false | 38 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/analytics-settings | 200 | — | — | false | 49 | pass | pass |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/feedback | 201 | — | 2026-12-04T20:13:19.597Z | false | 20 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/heartbeat | 200 | 0 | — | — | 21 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9f6mhi010rigbk8ypp9y8q&paired=true&online=true | 200 | 1 | 2026-12-04T20:13:20.200Z | false | 17 | pass | pass |
| GET /api/v1/admin/devices/cmx9f7zpf013pigbkblsdg9g9 | 200 | — | 2026-12-04T20:13:20.200Z | false | 28 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T20:13:20.820Z | false | 36 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9f884z014rigbkqx3opkg3 | 200 | — | 2026-12-04T20:13:20.820Z | false | 30 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9f7zpf013pigbkblsdg9g9 | 200 | 1 | 2026-12-04T20:13:20.820Z | false | 25 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9f884z014rigbkqx3opkg3 | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T20:13:22.633Z | false | 35 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T20:13:22.633Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/broadcasts | 200 | 1 | 2026-12-04T20:13:22.633Z | false | 48 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9f89jc0151igbk4ztx2zeq | 204 | — | — | — | 42 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9f7t8s0005ig3gqkd53a2j | 200 | — | 2026-12-04T20:13:23.841Z | false | 44 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T20:13:23.841Z | false | 38 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9f7t8s0005ig3gqkd53a2j | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T20:13:19.597Z | false | 79 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9f7t970007ig3gw62yhqw3 | 200 | — | 2026-12-04T20:13:01.531Z | false | 56 | pass | pass |
| GET /api/v1/me/devices/cmx9f7zpf013pigbkblsdg9g9/log-consents | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/me/devices/cmx9f7zpf013pigbkblsdg9g9/log-consents | 201 | — | 2026-12-04T20:13:25.647Z | false | 23 | pass | pass |
| POST /api/v1/admin/devices/cmx9f7zpf013pigbkblsdg9g9/log-requests | 202 | — | 2026-12-04T20:13:26.262Z | false | 37 | pass | pass |
| GET /api/v1/admin/devices/cmx9f7zpf013pigbkblsdg9g9/log-requests | 200 | 1 | 2026-12-04T20:13:26.262Z | false | 40 | pass | pass |
| GET /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/log-requests | 200 | 1 | 2026-12-04T20:13:26.262Z | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9f7zpf013pigbkblsdg9g9/log-requests/cmx9f8cc5015migbkteh5i0f0/result | 200 | — | — | false | 25 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9f7zpf013pigbkblsdg9g9/log-requests/cmx9f8cc5015migbkteh5i0f0 | 200 | 1 | 2026-12-04T20:13:26.262Z | false | 20 | pass | pass |
| DELETE /api/v1/me/devices/cmx9f7zpf013pigbkblsdg9g9/log-consents/cmx9f8bv3015iigbkbx3nt5c3 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 38 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 70 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 82 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 72 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 77 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 75 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 73 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 66 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 56 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 57 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 97 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 54 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 40 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 396 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 19 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 23 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:13:37.162Z | — | 41 | pass | pass |
| GET /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/status | 200 | — | 2026-12-04T20:13:37.162Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T20:13:37.162Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmx9f8kqx015yigbkivuvqvhq | 200 | — | 2026-12-04T20:13:37.162Z | — | 29 | pass | pass |
| GET /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| PUT /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/display-settings | 200 | 11 | — | — | 63 | pass | pass |
| GET /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/feed | 200 | 80 | 2026-12-04T20:13:39.660Z | false | 3067 | pass | pass |
| POST /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/events | 202 | — | — | — | 77 | pass | pass |
| POST /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T20:13:43.333Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/actions | 201 | — | 2026-12-04T20:13:43.941Z | — | 27 | pass | pass |
| GET /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/actions | 200 | 1 | 2026-12-04T20:13:43.941Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/actions/cmx9f8pz9016digbkploqcjqk/ack | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9f8kqx015yigbkivuvqvhq/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 16 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 18 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/ucrakE1Z6Alo | 302 | — | — | — | 44 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T20:13:45.763Z | false | 70 | pass | pass |
| DELETE /api/v1/me/devices/cmx9f8kqx015yigbkivuvqvhq | 204 | — | — | — | 39 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 388 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 431 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 473 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 439 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T19:54:00.000Z | false | 134 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 41 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 40 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 70 | 2026-12-04T20:13:49.000Z | false | 320 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 128 | 2026-12-04T20:13:50.000Z | false | 286 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 22 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 2006 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1352 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 786 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 36 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 281 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T20:14:14.000Z | false | 103 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T20:14:14.000Z | false | 164 | pass | pass · Replay strictly after Last-Event-ID 5030 |

Passed 383/383. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
