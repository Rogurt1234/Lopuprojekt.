# Real backend endpoint audit (frontend-ready-stored-layer-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 338 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 189 | pass | pass |
| GET /health/ready | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2600 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T20:01:53.830Z | false | 28 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T19:54:00.000Z | false | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T19:54:00.000Z | false | 32 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | true | 2422 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 73 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 43 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | true | 2409 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | true | 1041 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 11 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T19:06:26.000Z | false | 138 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 285 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 341 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 51 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | true | 3336 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 270 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 248 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 144 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 490 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 396 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 35 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 39 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T19:54:00.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx9er6ib00crigbkcwj8xs4w | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T20:02:18.330Z | — | 22 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T20:02:18.330Z | — | 8 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T20:02:18.460Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9eu1240001ign8vfys879g | 200 | — | 2026-12-04T20:02:18.460Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9eu0yh00gzigbk2ie1zb5k | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 14 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9eu3ah00h2igbkiv2cr9wn | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9eu3ah00h2igbkiv2cr9wn | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 374 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T20:02:24.399Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T19:51:00.000Z | false | 33 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T20:02:25.606Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T20:02:25.606Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9eu6kl00h7igbk2s1wobwo | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T20:02:25.028Z | — | 19 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T20:02:25.028Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 16 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 40 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T19:56:00.000Z | false | 85 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 63 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 50 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 116 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 61 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 116 | 2026-12-04T00:00:00.000Z | false | 105 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 302 | 2026-12-04T19:40:04.000Z | false | 324 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T18:55:00.000Z | false | 11 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T18:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 230 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T19:30:00.000Z | true | 2686 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T19:30:00.000Z | true | 2974 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T19:50:57.000Z | false | 217 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 16 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | true | 2424 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | true | 603 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T19:50:00.000Z | false | 2345 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T19:40:00.000Z | true | 326 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T22:00:00.000Z | false | 202 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | true | 341 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T19:30:31.000Z | true | 354 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T18:54:34.447Z | true | 381 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 27 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T20:00:00.000Z | true | 65 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 46 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:54:44.000Z | false | 156 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T19:40:00.000Z | true | 7 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796413200/0/0/0.png | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:02:40.724Z | — | 64 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T20:02:40.724Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T20:02:40.724Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9eui8j00i3igbkxkv6zukl | 200 | — | 2026-12-04T20:02:40.724Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T20:02:41.982Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9euj7h0003ign8wsutkdh3/read | 200 | — | 2026-12-04T20:02:41.982Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T20:02:41.982Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 8745 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T20:02:43.756Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9eukks00i5igbkbjh3pk14 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 63 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:02:44.975Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T20:02:46.817Z | false | 59 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T20:02:47.409Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/63c4c423-5033-46a9-898e-27b24c1ff87c | 200 | 0 | 2026-12-04T20:02:47.400Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ea2f68a5-824f-4e1b-afc4-9c3cc43f860d | 200 | — | 2026-12-04T20:02:46.817Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/63c4c423-5033-46a9-898e-27b24c1ff87c/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9eulin00i7igbkqbbr201f/home | 200 | — | 2026-12-04T20:02:47.400Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9eulin00i7igbkqbbr201f/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9eulin00i7igbkqbbr201f/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T20:02:52.840Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9eulin00i7igbkqbbr201f/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9eulin00i7igbkqbbr201f/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/63c4c423-5033-46a9-898e-27b24c1ff87c | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T20:02:55.870Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T20:02:55.870Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx9eutxa00icigbk7cgena22 | 200 | 0 | 2026-12-04T20:02:55.870Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9eutxa00icigbk7cgena22 | 200 | — | 2026-12-04T20:02:55.870Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx9eutxa00icigbk7cgena22/space | 200 | — | 2026-12-04T20:02:55.870Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9eutxa00icigbk7cgena22/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/lists | 201 | — | 2026-12-04T20:03:00.260Z | false | 655 | pass | pass |
| PATCH /api/v1/households/cmx9eutxa00icigbk7cgena22/lists/cmx9euxb700ikigbk18gnihvp | 200 | — | 2026-12-04T20:03:00.260Z | false | 54 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/lists/cmx9euxb700ikigbk18gnihvp/items | 201 | — | 2026-12-04T20:03:01.387Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9eutxa00icigbk7cgena22/lists/cmx9euxb700ikigbk18gnihvp/items/cmx9euy6i00isigbkwy3u5qdm | 200 | — | 2026-12-04T20:03:01.387Z | false | 41 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/notes | 201 | — | 2026-12-04T20:03:02.602Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx9eutxa00icigbk7cgena22/notes/cmx9euz4a00iuigbkee29fxm5 | 200 | — | 2026-12-04T20:03:02.602Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/reminders | 201 | — | 2026-12-04T20:03:03.818Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9eutxa00icigbk7cgena22/reminders/cmx9ev02200iwigbkbu2f14it | 200 | — | 2026-12-04T20:03:03.818Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9eutxa00icigbk7cgena22/notices/missing/read | 404 | — | — | — | 20 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:03:05.634Z | — | 23 | pass | pass |
| PUT /api/v1/households/cmx9eutxa00icigbk7cgena22/devices/cmx9ev1gh00iyigbk6hmv5h2p | 200 | — | 2026-12-04T20:02:55.870Z | false | 38 | pass | pass |
| GET /api/v1/devices/cmx9ev1gh00iyigbk6hmv5h2p/household | 200 | — | 2026-12-04T20:03:03.818Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9ev1gh00iyigbk6hmv5h2p/agenda | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9ev1gh00iyigbk6hmv5h2p/household/actions | 200 | — | — | false | 44 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/devices/cmx9ev1gh00iyigbk6hmv5h2p | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T20:03:09.274Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/71f7cb9c-27b4-4dec-94cc-350bc7754394 | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 502 | — | — | — | 923 | pass | FAIL · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. Unexpected server error: CALENDAR_PROVIDER_UNAVAILABLE. |
| PATCH /api/v1/me/calendars/connections/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/calendars/connections/missing/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/missing | 404 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/lists/cmx9euxb700ikigbk18gnihvp/items/cmx9euy6i00isigbkwy3u5qdm | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/lists/cmx9euxb700ikigbk18gnihvp | 204 | — | — | — | 22 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/notes/cmx9euz4a00iuigbkee29fxm5 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22/reminders/cmx9ev02200iwigbkbu2f14it | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx9eutxa00icigbk7cgena22 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 100 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 92 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 90 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 86 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 146 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T19:05:04.412Z | false | 1208 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 5 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T20:03:22.907Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/db7ed5a2-5a11-4201-9ef0-5773ceb5c9cf | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T20:03:24.717Z | false | 17 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T20:03:24.717Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9evg6l00jjigbk86t723ch/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9etyxo00gxigbk7l93ejv0 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-894f85df928561d9828c | 200 | 1 | 2026-12-04T20:03:19.886Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx9evcgd0004ign8ndybqhvo | 200 | — | 2026-12-04T20:03:19.886Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx9evcgd0004ign8ndybqhvo | 200 | — | 2026-12-04T20:03:19.886Z | false | 18 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 88 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T20:02:39.277Z | false | 497 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T20:00:00.555Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 14 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T20:03:25.022Z | false | 34 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T20:03:27.781Z | false | 21 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 40 | 2026-12-04T20:03:27.795Z | false | 33 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9etyxo00gxigbk7l93ejv0 | 200 | 23 | 2026-12-04T20:03:27.837Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 32 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:03:28.381Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T20:03:30.212Z | false | 27 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9evkf700kpigbkjwsu2mei | 200 | — | 2026-12-04T20:03:30.212Z | false | 22 | pass | pass |
| GET /api/v1/admin/experiments/cmx9evkf700kpigbkjwsu2mei/results | 200 | 0 | 2026-12-04T20:03:30.212Z | false | 27 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx9evkf700kpigbkjwsu2mei/events | 202 | — | — | false | 15 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/experiments | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/experiments/cmx9evkf700kpigbkjwsu2mei/events | 202 | — | — | false | 21 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T20:03:32.067Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/releases?version=0.0.0-audit.probeab616ba0c2c647f9 | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/releases/cmx9evmak00kwigbkqqxqf9t9/seen | 404 | — | — | — | 16 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9er5s500cnigbk6js7gsc9/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 15 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/translations | 200 | 1 | — | false | 23 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx7xd3lv001iig4c3gh842l6/briefing/audio?lang=et | 200 | — | — | false | 104 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 71 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/narration | 200 | — | — | false | 118 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9elep5005figbkpivssjjq/coverage | 200 | 2 | 2026-12-04T19:50:57.000Z | false | 32 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/coverage | 200 | 2 | 2026-12-04T19:50:57.000Z | false | 32 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 34 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 37 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T20:00:01.628Z | false | 21 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T19:41:37.428Z | false | 32 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 14 | 2026-12-04T19:41:37.472Z | false | 27 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T20:03:36.881Z | false | 18 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/analytics-settings | 200 | — | — | false | 29 | pass | pass |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/feedback | 201 | — | 2026-12-04T20:03:38.090Z | false | 18 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9etyxo00gxigbk7l93ejv0&paired=true&online=true | 200 | 1 | 2026-12-04T20:03:38.692Z | false | 16 | pass | pass |
| GET /api/v1/admin/devices/cmx9evj0d00kiigbkhjytjtll | 200 | — | 2026-12-04T20:03:38.692Z | false | 19 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T20:03:39.299Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9evrfm00lkigbkapnhne8q | 200 | — | 2026-12-04T20:03:39.299Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9evj0d00kiigbkhjytjtll | 200 | 1 | 2026-12-04T20:03:39.299Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9evrfm00lkigbkapnhne8q | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T20:03:41.128Z | false | 32 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T20:03:41.128Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/broadcasts | 200 | 1 | 2026-12-04T20:03:41.128Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9evsug00lvigbkqoy5sspe | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9evcgk0005ign8tnvrewqc | 200 | — | 2026-12-04T20:03:42.332Z | false | 28 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T20:03:42.332Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9evcgk0005ign8tnvrewqc | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T20:03:38.090Z | false | 28 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9evcgq0007ign8u4ku7xhg | 200 | — | 2026-12-04T20:03:19.898Z | false | 22 | pass | pass |
| GET /api/v1/me/devices/cmx9evj0d00kiigbkhjytjtll/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx9evj0d00kiigbkhjytjtll/log-consents | 201 | — | 2026-12-04T20:03:44.142Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9evj0d00kiigbkhjytjtll/log-requests | 202 | — | 2026-12-04T20:03:44.760Z | false | 33 | pass | pass |
| GET /api/v1/admin/devices/cmx9evj0d00kiigbkhjytjtll/log-requests | 200 | 1 | 2026-12-04T20:03:44.760Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/log-requests | 200 | 1 | 2026-12-04T20:03:44.760Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9evj0d00kiigbkhjytjtll/log-requests/cmx9evvnc00mfigbk4tnclv4i/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9evj0d00kiigbkhjytjtll/log-requests/cmx9evvnc00mfigbk4tnclv4i | 200 | 1 | 2026-12-04T20:03:44.760Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx9evj0d00kiigbkhjytjtll/log-consents/cmx9evv6600mbigbkh5eg5cdp | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 36 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 56 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 44 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 87 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 395 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 26 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T20:03:55.648Z | — | 22 | pass | pass |
| GET /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/status | 200 | — | 2026-12-04T20:03:55.648Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T20:03:55.648Z | false | 7 | pass | pass |
| PATCH /api/v1/me/devices/cmx9ew41s00mrigbkglvgcjja | 200 | — | 2026-12-04T20:03:55.648Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/display-settings | 200 | 11 | — | — | 27 | pass | pass |
| GET /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/feed | 200 | 80 | 2026-12-04T20:03:58.112Z | true | 5379 | pass | pass |
| POST /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/events | 202 | — | — | — | 80 | pass | pass |
| POST /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T20:04:04.102Z | false | 26 | pass | pass |
| POST /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/actions | 201 | — | 2026-12-04T20:04:04.699Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/actions | 200 | 1 | 2026-12-04T20:04:04.699Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/actions/cmx9ewb1700nbigbk2pxllcb5/ack | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9ew41s00mrigbkglvgcjja/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 35 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 12 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/BcAsDu5-dKO3 | 302 | — | — | — | 28 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T20:04:06.518Z | true | 63 | pass | pass |
| DELETE /api/v1/me/devices/cmx9ew41s00mrigbkglvgcjja | 204 | — | — | — | 30 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 328 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 329 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 338 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 488 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T19:54:00.000Z | false | 124 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 81 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 54 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 67 | 2026-12-04T20:00:02.000Z | true | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 126 | 2026-12-04T19:42:08.000Z | true | 777 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 4755 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | true | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | true | 804 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | true | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 268 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T20:04:23.000Z | false | 88 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T20:04:23.000Z | false | 91 | pass | pass · Replay strictly after Last-Event-ID 4979 |

Passed 381/382. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
