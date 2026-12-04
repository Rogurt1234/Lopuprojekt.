# Real backend endpoint audit (frontend-development-clock-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 200 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 168 | pass | pass |
| GET /health/ready | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 1660 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 8 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T21:45:38.201Z | false | 22 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T21:27:54.000Z | true | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T21:35:48.000Z | true | 27 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 16 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 37 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 27 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 2 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T21:16:54.000Z | true | 79 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 238 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T21:09:00.000Z | false | 304 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 395 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 224 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 14 | — | false | 145 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 112 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 375 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 290 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 36 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T21:35:48.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx9i9b8l005oigo8d8jrjqr3 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T21:45:53.020Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T21:45:53.020Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T21:45:53.132Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9ij8bv0001igykyjoi3cjh | 200 | — | 2026-12-04T21:45:53.132Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9ij88r003vigeskuifqo4j | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9ijakn003xiges5qfepy2x | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9ijakn003xiges5qfepy2x | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 301 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T21:45:59.058Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T21:30:47.000Z | false | 21 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T21:46:00.301Z | — | 81 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T21:46:00.301Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9ijdv00041iges3ngeh5l4 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T21:46:00.443Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T21:46:00.443Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 35 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T21:35:48.000Z | true | 87 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:54:13.277Z | false | 63 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 43 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 951 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | true | 46 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 120 | 2026-12-04T00:00:00.000Z | false | 130 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 302 | 2026-12-04T19:40:04.000Z | false | 224 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T20:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T20:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 195 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T21:45:00.000Z | true | 384 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T21:45:00.000Z | true | 440 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T20:45:00.000Z | true | 122 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 257 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 436 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T21:30:00.000Z | false | 169 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T21:40:00.000Z | false | 183 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T23:45:00.000Z | false | 183 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 9 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:36:01.000Z | false | 208 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T19:29:47.096Z | true | 2418 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 256 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 257 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T21:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T20:58:38.000Z | true | 76 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T21:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796420400/0/0/0.png | 200 | — | — | — | 191 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T21:46:08.499Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T21:46:08.499Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T21:46:08.499Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9ijk6q004bigesrqsbsoo1 | 200 | — | 2026-12-04T21:46:08.499Z | — | 58 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T21:46:09.794Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9ijl6q0003igykakvdghu9/read | 200 | — | 2026-12-04T21:46:09.794Z | — | 22 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T21:46:09.794Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 9291 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T21:46:11.513Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9ijmih004digesofvjidik | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:46:12.723Z | — | 36 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T21:46:14.562Z | false | 50 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T21:46:15.150Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/839ca290-a243-4302-869e-1c98b77cca1c | 200 | 0 | 2026-12-04T21:46:15.142Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/a8ef265e-6246-4d8f-be26-3efa05689b94 | 200 | — | 2026-12-04T21:46:14.562Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/839ca290-a243-4302-869e-1c98b77cca1c/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9ijng3004eiges7nmmgrch/home | 200 | — | 2026-12-04T21:46:15.142Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9ijng3004eiges7nmmgrch/home/actions | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9ijng3004eiges7nmmgrch/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T21:46:20.608Z | false | 17 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9ijng3004eiges7nmmgrch/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9ijng3004eiges7nmmgrch/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/839ca290-a243-4302-869e-1c98b77cca1c | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T21:46:23.628Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T21:46:23.628Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9ijvv0004gigesmd0ctiqs | 200 | 0 | 2026-12-04T21:46:23.628Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx9ijvv0004gigesmd0ctiqs | 200 | — | 2026-12-04T21:46:23.628Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/space | 200 | — | 2026-12-04T21:46:23.628Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/members/missing | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/lists | 201 | — | 2026-12-04T21:46:27.856Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/lists/cmx9ijz4f004iiges2j7jilm7 | 200 | — | 2026-12-04T21:46:27.856Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/lists/cmx9ijz4f004iiges2j7jilm7/items | 201 | — | 2026-12-04T21:46:29.074Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/lists/cmx9ijz4f004iiges2j7jilm7/items/cmx9ik029004kigeszzolne8a | 200 | — | 2026-12-04T21:46:29.074Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/notes | 201 | — | 2026-12-04T21:46:30.282Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/notes/cmx9ik0zu004migesbgvyoses | 200 | — | 2026-12-04T21:46:30.282Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/reminders | 201 | — | 2026-12-04T21:46:31.487Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/reminders/cmx9ik1xb004oigeszgr4o5q7 | 200 | — | 2026-12-04T21:46:31.487Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:46:33.303Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/devices/cmx9ik3bq004pigest8q162zw | 200 | — | 2026-12-04T21:46:23.628Z | false | 39 | pass | pass |
| GET /api/v1/devices/cmx9ik3bq004pigest8q162zw/household | 200 | — | 2026-12-04T21:46:31.487Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9ik3bq004pigest8q162zw/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9ik3bq004pigest8q162zw/household/actions | 200 | — | — | false | 43 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/devices/cmx9ik3bq004pigest8q162zw | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T21:46:36.949Z | false | 42 | pass | pass |
| DELETE /api/v1/me/parcels/c21bd4d8-73a5-46c5-b59d-83b48539f835 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T21:46:38.173Z | false | 217 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 159 | pass | pass |
| PATCH /api/v1/me/calendars/connections/431dd84e-07bb-4fc2-bf95-ff04ca1e9957 | 200 | — | 2026-12-04T21:46:38.173Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/431dd84e-07bb-4fc2-bf95-ff04ca1e9957/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/431dd84e-07bb-4fc2-bf95-ff04ca1e9957 | 204 | — | — | — | 36 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/lists/cmx9ijz4f004iiges2j7jilm7/items/cmx9ik029004kigeszzolne8a | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/lists/cmx9ijz4f004iiges2j7jilm7 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/notes/cmx9ik0zu004migesbgvyoses | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs/reminders/cmx9ik1xb004oigeszgr4o5q7 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9ijvv0004gigesmd0ctiqs | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 92 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 89 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 107 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 81 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 147 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T21:05:01.166Z | false | 1082 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 29 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 42 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T21:46:50.117Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/ca486116-bb72-43b4-9f9f-98f059f09673 | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T21:46:51.939Z | false | 21 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T21:46:51.939Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9ikhpe0055iges1w4b86bt/label | 200 | — | — | false | 18 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9ij65h003tigeslfh8bud6 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-8ab5c432846fc1545cfc | 200 | 1 | 2026-12-04T21:46:47.091Z | false | 13 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ikdyq0004igykle32gztz | 200 | — | 2026-12-04T21:46:47.091Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ikdyq0004igykle32gztz | 200 | — | 2026-12-04T21:46:47.091Z | false | 23 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 89 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T21:46:08.442Z | false | 524 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T21:45:00.417Z | false | 27 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T21:46:50.039Z | false | 29 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T21:46:55.054Z | false | 29 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-04T21:46:55.065Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9ij65h003tigeslfh8bud6 | 200 | 23 | 2026-12-04T21:46:55.102Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 24 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:46:55.646Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T21:46:57.481Z | false | 27 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9iklzc0068igesblwb47sm | 200 | — | 2026-12-04T21:46:57.481Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx9iklzc0068igesblwb47sm/results | 200 | 0 | 2026-12-04T21:46:57.481Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/experiments/cmx9iklzc0068igesblwb47sm/events | 202 | — | — | false | 20 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9ikkke0063igesydzxku40/experiments | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/experiments/cmx9iklzc0068igesblwb47sm/events | 202 | — | — | false | 20 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T21:46:59.319Z | false | 27 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9ikkke0063igesydzxku40/releases?version=0.0.0-audit.probed54d982d7e0fe627 | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/releases/cmx9iknuq006figesfe74qtdp/seen | 404 | — | — | — | 116 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9i99j4005gigo8c7yvchkj/translation?language=et | 200 | — | — | false | 22 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/translations | 200 | 1 | — | false | 34 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx7xd3lk001cig4c38r8en1i/briefing/audio?lang=et | 200 | — | — | true | 102 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | true | 106 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/narration | 200 | — | — | true | 117 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 7 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9gr6bz0013ig1c6wrnpva3/coverage | 200 | 2 | 2026-12-04T20:19:52.000Z | false | 35 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/coverage | 200 | 2 | 2026-12-04T20:19:52.000Z | false | 36 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 54 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T21:40:44.165Z | false | 20 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T21:27:35.478Z | false | 30 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-04T21:27:35.509Z | false | 31 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T21:47:04.145Z | false | 20 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9ikkke0063igesydzxku40/analytics-settings | 200 | — | — | false | 30 | pass | pass |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/analytics/events | 202 | — | — | false | 17 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/feedback | 201 | — | 2026-12-04T21:47:05.355Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9ikkke0063igesydzxku40/feature-flags | 200 | 49 | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/heartbeat | 200 | 0 | — | — | 22 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9ij65h003tigeslfh8bud6&paired=true&online=true | 200 | 1 | 2026-12-04T21:47:05.954Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmx9ikkke0063igesydzxku40 | 200 | — | 2026-12-04T21:47:05.954Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T21:47:06.558Z | false | 25 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9ikszh0072iges7qa5bnhf | 200 | — | 2026-12-04T21:47:06.558Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ikkke0063igesydzxku40 | 200 | 1 | 2026-12-04T21:47:06.558Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9ikszh0072iges7qa5bnhf | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T21:47:08.376Z | false | 26 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T21:47:08.376Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9ikkke0063igesydzxku40/broadcasts | 200 | 1 | 2026-12-04T21:47:08.376Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9ikue0007cigeshnof9rur | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ikdyv0005igykfk0rwav9 | 200 | — | 2026-12-04T21:47:09.594Z | false | 23 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T21:47:09.594Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9ikdyv0005igykfk0rwav9 | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T21:47:05.355Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9ikdz00007igykbmq8s7xl | 200 | — | 2026-12-04T21:46:47.101Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx9ikkke0063igesydzxku40/log-consents | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/devices/cmx9ikkke0063igesydzxku40/log-consents | 201 | — | 2026-12-04T21:47:11.397Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmx9ikkke0063igesydzxku40/log-requests | 202 | — | 2026-12-04T21:47:12.010Z | false | 27 | pass | pass |
| GET /api/v1/admin/devices/cmx9ikkke0063igesydzxku40/log-requests | 200 | 1 | 2026-12-04T21:47:12.010Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9ikkke0063igesydzxku40/log-requests | 200 | 1 | 2026-12-04T21:47:12.010Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9ikkke0063igesydzxku40/log-requests/cmx9ikx6x007wiges5xbjy6gp/result | 200 | — | — | false | 19 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9ikkke0063igesydzxku40/log-requests/cmx9ikx6x007wiges5xbjy6gp | 200 | 1 | 2026-12-04T21:47:12.010Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx9ikkke0063igesydzxku40/log-consents/cmx9ikwpx007siges8cs0ffua | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 37 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 66 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 12 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 11 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 43 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 72 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 21 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 407 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 18 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 15 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 55 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T21:47:22.919Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/status | 200 | — | 2026-12-04T21:47:22.919Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T21:47:22.919Z | false | 7 | pass | pass |
| PATCH /api/v1/me/devices/cmx9il5ly0085igesv3cxy6y8 | 200 | — | 2026-12-04T21:47:22.919Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/display-settings | 200 | 11 | — | — | 39 | pass | pass |
| GET /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/feed | 200 | 80 | 2026-12-04T21:47:25.402Z | true | 1136 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/events | 202 | — | — | — | 66 | pass | pass |
| POST /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T21:47:27.144Z | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/actions | 201 | — | 2026-12-04T21:47:27.744Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/actions | 200 | 1 | 2026-12-04T21:47:27.744Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/actions/cmx9il9c0008vigesvts5dten/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9il5ly0085igesv3cxy6y8/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 15 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/piudL_XOMlKF | 302 | — | — | — | 21 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T21:47:29.553Z | false | 52 | pass | pass |
| DELETE /api/v1/me/devices/cmx9il5ly0085igesv3cxy6y8 | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 297 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 289 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 306 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 372 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T21:27:54.000Z | true | 99 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=et | 200 | 5 | — | true | 82 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=en | 200 | 5 | — | true | 135 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 263 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1223 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 406 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | true | 227 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T22:05:01.266Z | false | 73 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T22:06:04.167700+00:00 | false | 82 | pass | pass · Replay strictly after Last-Event-ID 5325 |

Passed 386/386. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
