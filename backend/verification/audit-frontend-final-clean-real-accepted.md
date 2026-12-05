# Real backend endpoint audit (frontend-final-clean-real-accepted)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 13 | — | — | 44 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 13 | — | — | 17 | pass | pass |
| GET /health/ready | 200 | — | — | — | 49 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 210 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 3 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:48:49.161Z | false | 23 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:46:07.607Z | false | 41 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:46:07.737Z | false | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T03:40:34.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T03:42:11.000Z | false | 13 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T03:40:34.000Z | false | 37 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 57 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:48:59.513Z | false | 113 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 12 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 20 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 10 | — | false | 128 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 110 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 408 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 331 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:49:01.188Z | false | 13 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T03:49:01.203Z | false | 13 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:49:01.222Z | false | 20 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 15 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T03:42:11.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9vgtqs001dig8wkesfnfjb | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:49:03.609Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:49:03.609Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:49:03.665Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9via0h0001igv4xby0kh1k | 200 | — | 2026-12-05T03:49:03.665Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9vi9yx00a7ign482z6xx1g | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9vicaz00a9ign43lw2jkcg | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9vicaz00a9ign43lw2jkcg | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 123 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:49:09.685Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T03:40:34.000Z | false | 28 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:49:10.910Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:49:10.910Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9viflp00adign4ffbsu1of | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 2 | 2026-12-05T03:47:36.616Z | — | 14 | pass | pass |
| GET /api/v1/admin/status | 200 | 2 | 2026-12-05T03:47:36.616Z | false | 16 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 16 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 35 | pass | pass |
| GET /metrics | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T03:42:11.000Z | false | 62 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 6 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-05T02:36:30.262Z | false | 48 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 37 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1191 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-04T22:26:01.000Z | false | 130 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 26 | 2026-12-05T00:00:00.000Z | false | 53 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 168 | 2026-12-05T03:24:24.000Z | false | 1585 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T02:55:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T02:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 63 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 3 | 2026-12-05T03:45:00.000Z | true | 111 | pass | pass |
| GET /api/v1/countries/EE | 200 | 5 | 2026-12-05T03:45:00.000Z | true | 135 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-05T00:43:18.000Z | false | 94 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 478 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T03:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 189 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 8 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T02:58:36.708Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796442000/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:49:16.079Z | — | 12 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:49:16.079Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:49:16.079Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9vijla00anign4k5pf6cos | 200 | — | 2026-12-05T03:49:16.079Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:49:17.342Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9vikke0003igv4bs39lzkj/read | 200 | — | 2026-12-05T03:49:17.342Z | — | 15 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:49:17.342Z | false | 25 | pass | pass · Replay strictly after Last-Event-ID 105 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 107 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:49:19.098Z | — | 11 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9vilx600apign4avif4f2d | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:49:20.300Z | — | 19 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:49:22.162Z | false | 37 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:49:22.762Z | false | 39 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/4b0b64fa-5385-4225-a372-1638e97075dc | 200 | 0 | 2026-12-05T03:49:22.755Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/96b16dc0-b43d-4241-a8bb-9f68f5f0716b | 200 | — | 2026-12-05T03:49:22.162Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/4b0b64fa-5385-4225-a372-1638e97075dc/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9vimuk00aqign4q9mjn3uy/home | 200 | — | 2026-12-05T03:49:22.755Z | false | 21 | pass | pass |
| POST /api/v1/devices/cmx9vimuk00aqign4q9mjn3uy/home/actions | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9vimuk00aqign4q9mjn3uy/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:49:28.181Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9vimuk00aqign4q9mjn3uy/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9vimuk00aqign4q9mjn3uy/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/4b0b64fa-5385-4225-a372-1638e97075dc | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:49:31.222Z | false | 15 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:49:31.222Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx9viv9y00asign4k4wyct4r | 200 | 0 | 2026-12-05T03:49:31.222Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx9viv9y00asign4k4wyct4r | 200 | — | 2026-12-05T03:49:31.222Z | false | 25 | pass | pass |
| GET /api/v1/households/cmx9viv9y00asign4k4wyct4r/space | 200 | — | 2026-12-05T03:49:31.222Z | false | 11 | pass | pass |
| GET /api/v1/households/cmx9viv9y00asign4k4wyct4r/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/lists | 201 | — | 2026-12-05T03:49:35.456Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9viv9y00asign4k4wyct4r/lists/cmx9viyjj00auign42mk3xkd4 | 200 | — | 2026-12-05T03:49:35.456Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/lists/cmx9viyjj00auign42mk3xkd4/items | 201 | — | 2026-12-05T03:49:36.671Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9viv9y00asign4k4wyct4r/lists/cmx9viyjj00auign42mk3xkd4/items/cmx9vizha00awign42okpn43f | 200 | — | 2026-12-05T03:49:36.671Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/notes | 201 | — | 2026-12-05T03:49:37.886Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx9viv9y00asign4k4wyct4r/notes/cmx9vj0f200ayign48ad1du26 | 200 | — | 2026-12-05T03:49:37.886Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/reminders | 201 | — | 2026-12-05T03:49:39.095Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9viv9y00asign4k4wyct4r/reminders/cmx9vj1cn00b0ign4cawm8zl0 | 200 | — | 2026-12-05T03:49:39.095Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx9viv9y00asign4k4wyct4r/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:49:40.926Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx9viv9y00asign4k4wyct4r/devices/cmx9vj2ri00b1ign42ldk90lm | 200 | — | 2026-12-05T03:49:31.222Z | false | 31 | pass | pass |
| GET /api/v1/devices/cmx9vj2ri00b1ign42ldk90lm/household | 200 | — | 2026-12-05T03:49:39.095Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9vj2ri00b1ign42ldk90lm/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9vj2ri00b1ign42ldk90lm/household/actions | 200 | — | — | false | 37 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/devices/cmx9vj2ri00b1ign42ldk90lm | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:49:44.573Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/f97bb3fe-4928-47e1-950c-31661408a749 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:49:45.824Z | false | 305 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 253 | pass | pass |
| PATCH /api/v1/me/calendars/connections/d297b3bf-79ae-43dc-96d6-91b7b2753f24 | 200 | — | 2026-12-05T03:49:45.824Z | false | 24 | pass | pass |
| POST /api/v1/me/calendars/connections/d297b3bf-79ae-43dc-96d6-91b7b2753f24/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 7 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/d297b3bf-79ae-43dc-96d6-91b7b2753f24 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/lists/cmx9viyjj00auign42mk3xkd4/items/cmx9vizha00awign42okpn43f | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/lists/cmx9viyjj00auign42mk3xkd4 | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/notes/cmx9vj0f200ayign48ad1du26 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r/reminders/cmx9vj1cn00b0ign4cawm8zl0 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx9viv9y00asign4k4wyct4r | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-05T22:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 12 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 31 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T03:49:56.731Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/9da11231-7d8d-4fa9-b64c-6af0cd51b4fe | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:49:58.550Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:49:58.550Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9vjgd100bhign4rsx2qx3k/label | 200 | — | — | false | 17 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9vi7fd00a1ign4fbp4rizt | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-cb0aae67b90d70d0457b | 200 | 1 | 2026-12-05T03:49:53.691Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vjcm30004igv406rn03yi | 200 | — | 2026-12-05T03:49:53.691Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx9vjcm30004igv406rn03yi | 200 | — | 2026-12-05T03:49:53.691Z | false | 21 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 30 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T03:49:15.945Z | false | 63 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:47:36.616Z | false | 17 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:50:01.587Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 3 | 2026-12-05T03:50:01.603Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9vi7fd00a1ign4fbp4rizt | 200 | 24 | 2026-12-05T03:50:01.640Z | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 24 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:50:02.197Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:50:04.015Z | false | 23 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9vjkku00ckign4e0ul8gx2 | 200 | — | 2026-12-05T03:50:04.015Z | false | 18 | pass | pass |
| GET /api/v1/admin/experiments/cmx9vjkku00ckign4e0ul8gx2/results | 200 | 0 | 2026-12-05T03:50:04.015Z | false | 25 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/me/experiments/cmx9vjkku00ckign4e0ul8gx2/events | 202 | — | — | false | 13 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/experiments | 200 | 0 | — | false | 18 | pass | pass |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/experiments/cmx9vjkku00ckign4e0ul8gx2/events | 202 | — | — | false | 15 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:50:05.852Z | false | 24 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/releases?version=0.0.0-audit.probecc7c5fef2f250c8d | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/releases/cmx9vjmfx00crign449civ2b5/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9vflip009figo81z8s2qqv/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/translations | 200 | 1 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9vgyua0029ig8w07zn8x58/briefing/audio?lang=et | 200 | — | — | false | 31 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 29 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/narration | 200 | — | — | false | 52 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9vgyua0029ig8w07zn8x58/coverage | 200 | 2 | 2026-12-03T10:29:57.000Z | false | 29 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/coverage | 200 | 2 | 2026-12-03T10:29:57.000Z | false | 33 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 8 | pass | pass |
| GET /api/v1/news/stories/cmx9vgytv0020ig8wk9z765r5/summary | 200 | 2 | 2026-12-04T14:14:50.000Z | false | 28 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/story-summary | 200 | 2 | 2026-12-04T14:14:50.000Z | false | 35 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:47:51.974Z | false | 16 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T03:47:36.616Z | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 2 | 2026-12-05T03:47:36.656Z | false | 24 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:50:10.673Z | false | 15 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/analytics/events | 202 | — | — | false | 15 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/feedback | 201 | — | 2026-12-05T03:50:11.890Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9vi7fd00a1ign4fbp4rizt&paired=true&online=true | 200 | 1 | 2026-12-05T03:50:12.496Z | false | 12 | pass | pass |
| GET /api/v1/admin/devices/cmx9vjj6d00cfign48r8aj7aq | 200 | — | 2026-12-05T03:50:12.496Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:50:13.116Z | false | 21 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9vjrlo00deign4749dp40a | 200 | — | 2026-12-05T03:50:13.116Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9vjj6d00cfign48r8aj7aq | 200 | 1 | 2026-12-05T03:50:13.116Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9vjrlo00deign4749dp40a | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:50:14.954Z | false | 39 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T03:50:14.954Z | false | 23 | pass | pass |
| GET /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/broadcasts | 200 | 1 | 2026-12-05T03:50:14.954Z | false | 54 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9vjt0q00doign4wub7tlh2 | 204 | — | — | — | 20 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9vjcm80005igv4bo2in8k9 | 200 | — | 2026-12-05T03:50:16.151Z | false | 28 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T03:50:16.151Z | false | 24 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9vjcm80005igv4bo2in8k9 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T03:50:11.890Z | false | 25 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9vjcmd0007igv4mvj5mkwu | 200 | — | 2026-12-05T03:49:53.701Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx9vjj6d00cfign48r8aj7aq/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx9vjj6d00cfign48r8aj7aq/log-consents | 201 | — | 2026-12-05T03:50:17.984Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9vjj6d00cfign48r8aj7aq/log-requests | 202 | — | 2026-12-05T03:50:18.594Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9vjj6d00cfign48r8aj7aq/log-requests | 200 | 1 | 2026-12-05T03:50:18.594Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/log-requests | 200 | 1 | 2026-12-05T03:50:18.594Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9vjj6d00cfign48r8aj7aq/log-requests/cmx9vjvtu00e8ign4sntkjvob/result | 200 | — | — | false | 19 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9vjj6d00cfign48r8aj7aq/log-requests/cmx9vjvtu00e8ign4sntkjvob | 200 | 1 | 2026-12-05T03:50:18.594Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx9vjj6d00cfign48r8aj7aq/log-consents/cmx9vjvcw00e4ign4f2tt74fb | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11T21:00:00.000Z | true | 37 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 44 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 7 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 13 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 11 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 14 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 54 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 64 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | false | 54 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 63 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 63 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 22 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 422 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 28 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 20 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:50:29.477Z | — | 29 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:50:31.306Z | false | 31 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:50:31.327Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/e91350c8-7a76-40d7-aca2-57bf18b9a174 | 200 | — | 2026-12-05T03:50:31.901Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/e91350c8-7a76-40d7-aca2-57bf18b9a174/url | 200 | — | 2026-12-05T03:50:31.901Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=e91350c8-7a76-40d7-aca2-57bf18b9a174&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=e91350c8-7a76-40d7-aca2-57bf18b9a174&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:50:31.901Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/e91350c8-7a76-40d7-aca2-57bf18b9a174/url | 200 | — | 2026-12-05T03:50:31.901Z | false | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=e91350c8-7a76-40d7-aca2-57bf18b9a174&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9vk48400ehign4daelhdx4/images | 200 | 1 | 2026-12-05T03:50:33.156Z | false | 8 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9vk48400ehign4daelhdx4/images/e91350c8-7a76-40d7-aca2-57bf18b9a174/url | 200 | — | 2026-12-05T03:50:31.901Z | false | 15 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/e91350c8-7a76-40d7-aca2-57bf18b9a174 | 204 | — | — | — | 32 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:50:34.951Z | false | 27 | pass | pass |
| GET /api/v1/devices/cmx9vk48400ehign4daelhdx4/status | 200 | — | 2026-12-05T03:50:29.477Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:50:29.477Z | false | 6 | pass | pass |
| PATCH /api/v1/me/devices/cmx9vk48400ehign4daelhdx4 | 200 | — | 2026-12-05T03:50:29.477Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9vk48400ehign4daelhdx4/display-settings | 200 | 11 | — | — | 10 | pass | pass |
| PUT /api/v1/devices/cmx9vk48400ehign4daelhdx4/display-settings | 200 | 11 | — | — | 63 | pass | pass |
| GET /api/v1/devices/cmx9vk48400ehign4daelhdx4/feed | 200 | 80 | 2026-12-05T03:50:36.233Z | true | 1663 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9vk48400ehign4daelhdx4/events | 202 | — | — | — | 93 | pass | pass |
| POST /api/v1/devices/cmx9vk48400ehign4daelhdx4/heartbeat | 200 | 0 | — | — | 23 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-05T03:50:38.500Z | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9vk48400ehign4daelhdx4/actions | 201 | — | 2026-12-05T03:50:39.098Z | — | 32 | pass | pass |
| GET /api/v1/devices/cmx9vk48400ehign4daelhdx4/actions | 200 | 1 | 2026-12-05T03:50:39.098Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9vk48400ehign4daelhdx4/actions/cmx9vkbnd00f0ign4eq1i1rmg/ack | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/devices/cmx9vk48400ehign4daelhdx4/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 19 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 17 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/w7HapwaQwjwu | 302 | — | — | — | 38 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 63 | pass | pass |
| DELETE /api/v1/me/devices/cmx9vk48400ehign4daelhdx4 | 204 | — | — | — | 36 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 30 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 351 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 321 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 328 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 556 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 41 | 2026-12-05T03:40:34.000Z | false | 52 | pass | pass |
| GET /api/v1/events/cmx9vfqsx01raigo80v54n8oj/briefing?language=et | 200 | 5 | — | false | 34 | pass | pass |
| GET /api/v1/events/cmx9vfqsx01raigo80v54n8oj/briefing?language=en | 200 | 5 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 195 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 247 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 2086 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1150 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 589 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 148 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T21:00:01.000Z | false | 18 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T21:00:01.000Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 3 |

Passed 406/406. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
