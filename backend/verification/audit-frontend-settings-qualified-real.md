# Real backend endpoint audit (frontend-settings-qualified-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 226 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 211 | pass | pass |
| GET /health/ready | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2535 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 14 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 9 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 6 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-05T01:05:14.541Z | false | 83 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T01:05:28.513Z | false | 241 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T00:56:25.000Z | true | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T00:56:25.000Z | true | 36 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 17 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 45 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 84 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 342 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 61 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 9 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T00:56:25.000Z | false | 133 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 267 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T21:09:00.000Z | false | 315 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 43 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 94 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 14 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 506 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 236 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 108 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 163 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 419 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 346 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 17 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 37 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T00:56:25.000Z | — | 10 | pass | pass |
| DELETE /api/v1/me/saved/cmx9pgkho002uigssspdmqztz | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T01:05:34.346Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T01:05:34.346Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T01:05:34.395Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9po14r0001igcs02j111td | 200 | — | 2026-12-05T01:05:34.395Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9po13d001sigbw2mm6rvl8 | 204 | — | — | — | 51 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 46 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9po3f1001uigbw0w0j13dw | 200 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9po3f1001uigbw0w0j13dw | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 68 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 302 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 36 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T01:05:40.386Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T00:46:07.000Z | false | 25 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T01:05:41.588Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T01:05:41.588Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9po6oj001yigbwfobaxf1m | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T01:05:40.006Z | — | 18 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T01:05:40.006Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 17 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 46 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T00:56:25.000Z | false | 140 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 53 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-04T18:54:13.277Z | false | 976 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 2470 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2521 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 308 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 30 | 2026-12-05T00:00:00.000Z | false | 1221 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 288 | 2026-12-04T18:19:18.000Z | false | 2736 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 103 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T23:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T23:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 191 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T01:00:00.000Z | true | 518 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T01:00:00.000Z | true | 615 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-05T00:43:18.000Z | false | 177 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | true | 2439 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 99 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 473 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T00:50:00.000Z | false | 1068 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T01:00:00.000Z | false | 192 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T03:00:00.000Z | false | 243 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 233 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 253 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T23:07:26.140Z | true | 2417 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 15 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T01:00:00.000Z | true | 32 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T22:36:44.000Z | false | 89 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T01:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796432400/0/0/0.png | 200 | — | — | — | 191 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T01:06:02.307Z | — | 52 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T01:06:02.307Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T01:06:02.307Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9pomo2002digbwh2he2p3i | 200 | — | 2026-12-05T01:06:02.307Z | — | 53 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T01:06:03.620Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9ponoj0003igcsy027b9af/read | 200 | — | 2026-12-05T01:06:03.620Z | — | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T01:06:03.620Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 9456 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 51 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T01:06:05.328Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9poozz002figbwrfvf15rd | 204 | — | — | — | 50 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T01:06:06.540Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 11 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T01:06:08.384Z | false | 54 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T01:06:08.973Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/5b1a7517-a2a9-4c68-b2cf-8ffac7fe2bcf | 200 | 0 | 2026-12-05T01:06:08.965Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/0bfd69a1-d9d8-4370-85e5-28d10710b3db | 200 | — | 2026-12-05T01:06:08.384Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/5b1a7517-a2a9-4c68-b2cf-8ffac7fe2bcf/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9popxo002gigbweyvswi07/home | 200 | — | 2026-12-05T01:06:08.965Z | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9popxo002gigbweyvswi07/home/actions | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9popxo002gigbweyvswi07/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T01:06:14.434Z | false | 17 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9popxo002gigbweyvswi07/home-commands/claim | 200 | — | — | false | 18 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9popxo002gigbweyvswi07/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/5b1a7517-a2a9-4c68-b2cf-8ffac7fe2bcf | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T01:06:17.485Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T01:06:17.485Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9poydp002iigbwvb6qnr9o | 200 | 0 | 2026-12-05T01:06:17.485Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9poydp002iigbwvb6qnr9o | 200 | — | 2026-12-05T01:06:17.485Z | false | 31 | pass | pass |
| GET /api/v1/households/cmx9poydp002iigbwvb6qnr9o/space | 200 | — | 2026-12-05T01:06:17.485Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9poydp002iigbwvb6qnr9o/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/members/missing | 404 | — | — | — | 14 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/lists | 201 | — | 2026-12-05T01:06:21.745Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmx9poydp002iigbwvb6qnr9o/lists/cmx9pp1o1002kigbwwe1iyi6s | 200 | — | 2026-12-05T01:06:21.745Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/lists/cmx9pp1o1002kigbwwe1iyi6s/items | 201 | — | 2026-12-05T01:06:22.953Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9poydp002iigbwvb6qnr9o/lists/cmx9pp1o1002kigbwwe1iyi6s/items/cmx9pp2ll002migbw02eauqyp | 200 | — | 2026-12-05T01:06:22.953Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/notes | 201 | — | 2026-12-05T01:06:24.168Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx9poydp002iigbwvb6qnr9o/notes/cmx9pp3jc002oigbwfqe3np3b | 200 | — | 2026-12-05T01:06:24.168Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/reminders | 201 | — | 2026-12-05T01:06:25.387Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmx9poydp002iigbwvb6qnr9o/reminders/cmx9pp4h6002qigbw631do6a7 | 200 | — | 2026-12-05T01:06:25.387Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9poydp002iigbwvb6qnr9o/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T01:06:27.190Z | — | 28 | pass | pass |
| PUT /api/v1/households/cmx9poydp002iigbwvb6qnr9o/devices/cmx9pp5va002rigbwnoz126d6 | 200 | — | 2026-12-05T01:06:17.485Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx9pp5va002rigbwnoz126d6/household | 200 | — | 2026-12-05T01:06:25.387Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9pp5va002rigbwnoz126d6/agenda | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9pp5va002rigbwnoz126d6/household/actions | 200 | — | — | false | 44 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/devices/cmx9pp5va002rigbwnoz126d6 | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T01:06:30.837Z | false | 47 | pass | pass |
| DELETE /api/v1/me/parcels/c0c71c92-dc5c-4b2f-8803-dbe372c73b68 | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T01:06:32.172Z | false | 340 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 157 | pass | pass |
| PATCH /api/v1/me/calendars/connections/942663af-65c7-4f8f-8526-7a87fdd3dc75 | 200 | — | 2026-12-05T01:06:32.172Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/942663af-65c7-4f8f-8526-7a87fdd3dc75/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/942663af-65c7-4f8f-8526-7a87fdd3dc75 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/lists/cmx9pp1o1002kigbwwe1iyi6s/items/cmx9pp2ll002migbw02eauqyp | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/lists/cmx9pp1o1002kigbwwe1iyi6s | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/notes/cmx9pp3jc002oigbwfqe3np3b | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o/reminders/cmx9pp4h6002qigbw631do6a7 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9poydp002iigbwvb6qnr9o | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 52 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 95 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T01:05:00.880Z | false | 1102 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 26 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 4 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 46 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T01:06:43.847Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/eac37b6c-f4f4-425a-9bd7-9b2cb7a1f1ed | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T01:06:45.671Z | false | 18 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T01:06:45.671Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9ppk4n0037igbwrzruiucd/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9pnz04001qigbwhe8yrf36 | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-65ec35ecbc0620ccc787 | 200 | 1 | 2026-12-05T01:06:40.818Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ppgdt0004igcsba69qdrt | 200 | — | 2026-12-05T01:06:40.818Z | false | 28 | pass | pass |
| PATCH /api/v1/admin/users/cmx9ppgdt0004igcsba69qdrt | 200 | — | 2026-12-05T01:06:40.818Z | false | 48 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 115 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T01:06:03.946Z | false | 657 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 10 | 2026-12-05T00:59:37.494Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T01:06:45.019Z | false | 30 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T01:06:48.955Z | false | 27 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-05T01:06:48.972Z | false | 34 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9pnz04001qigbwhe8yrf36 | 200 | 23 | 2026-12-05T01:06:49.012Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T01:06:49.544Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T01:06:51.379Z | false | 32 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9ppoj7004aigbwie26i1zt | 200 | — | 2026-12-05T01:06:51.379Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx9ppoj7004aigbwie26i1zt/results | 200 | 0 | 2026-12-05T01:06:51.379Z | false | 22 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/me/experiments/cmx9ppoj7004aigbwie26i1zt/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9ppn480045igbw59vr4zwy/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/experiments/cmx9ppoj7004aigbwie26i1zt/events | 202 | — | — | false | 19 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T01:06:53.231Z | false | 29 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9ppn480045igbw59vr4zwy/releases?version=0.0.0-audit.probe0955ec15f6eebd2c | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/releases/cmx9ppqes004higbw9eq8x4xh/seen | 404 | — | — | — | 16 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9pghnf002pigssuaj0jrpx/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 19 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/translations | 200 | 1 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9ouabm005nigw0jfe3obgb/briefing/audio?lang=et | 200 | — | — | false | 129 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 65 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/narration | 200 | — | — | false | 94 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9ouabm005nigw0jfe3obgb/coverage | 200 | 14 | 2026-12-04T21:12:07.000Z | false | 39 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/coverage | 200 | 14 | 2026-12-04T21:12:07.000Z | false | 39 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9ouabm005nigw0jfe3obgb/summary | 200 | 3 | 2026-12-04T17:11:59.000Z | false | 38 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/story-summary | 200 | 3 | 2026-12-04T17:11:59.000Z | false | 36 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T00:59:38.791Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T23:25:16.016Z | false | 28 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-04T23:25:16.050Z | false | 44 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T01:06:58.049Z | false | 22 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9ppn480045igbw59vr4zwy/analytics-settings | 200 | — | — | false | 27 | pass | pass |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/analytics/events | 202 | — | — | false | 19 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/feedback | 201 | — | 2026-12-05T01:06:59.266Z | false | 22 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9ppn480045igbw59vr4zwy/feature-flags | 200 | 49 | — | false | 9 | pass | pass |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/heartbeat | 200 | 0 | — | — | 19 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9pnz04001qigbwhe8yrf36&paired=true&online=true | 200 | 1 | 2026-12-05T01:06:59.865Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9ppn480045igbw59vr4zwy | 200 | — | 2026-12-05T01:06:59.865Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T01:07:00.474Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9ppvjt0054igbwikwu9160 | 200 | — | 2026-12-05T01:07:00.474Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9ppn480045igbw59vr4zwy | 200 | 1 | 2026-12-05T01:07:00.474Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9ppvjt0054igbwikwu9160 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T01:07:02.305Z | false | 24 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T01:07:02.305Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx9ppn480045igbw59vr4zwy/broadcasts | 200 | 1 | 2026-12-05T01:07:02.305Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9ppwyp005eigbwjq3msj8h | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9ppge00005igcs24zwcfe6 | 200 | — | 2026-12-05T01:07:03.523Z | false | 28 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T01:07:03.523Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9ppge00005igcs24zwcfe6 | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T01:06:59.266Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9ppge50007igcsr6o9nh2e | 200 | — | 2026-12-05T01:06:40.829Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9ppn480045igbw59vr4zwy/log-consents | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/devices/cmx9ppn480045igbw59vr4zwy/log-consents | 201 | — | 2026-12-05T01:07:05.332Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9ppn480045igbw59vr4zwy/log-requests | 202 | — | 2026-12-05T01:07:05.946Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx9ppn480045igbw59vr4zwy/log-requests | 200 | 1 | 2026-12-05T01:07:05.946Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9ppn480045igbw59vr4zwy/log-requests | 200 | 1 | 2026-12-05T01:07:05.946Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx9ppn480045igbw59vr4zwy/log-requests/cmx9ppzru005yigbw9au90fbj/result | 200 | — | — | false | 20 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9ppn480045igbw59vr4zwy/log-requests/cmx9ppzru005yigbw9au90fbj | 200 | 1 | 2026-12-05T01:07:05.946Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx9ppn480045igbw59vr4zwy/log-consents/cmx9ppzar005uigbwwheoob35 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 32 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 58 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 11 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 11 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 77 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 37 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 362 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 15 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T01:07:16.858Z | — | 63 | pass | pass |
| GET /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/status | 200 | — | 2026-12-05T01:07:16.858Z | — | 22 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T01:07:16.858Z | false | 13 | pass | pass |
| PATCH /api/v1/me/devices/cmx9pq86y0067igbwgjscnqyw | 200 | — | 2026-12-05T01:07:16.858Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/feed | 200 | 80 | 2026-12-05T01:07:19.333Z | true | 1073 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T01:07:21.010Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/actions | 201 | — | 2026-12-05T01:07:21.611Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/actions | 200 | 1 | 2026-12-05T01:07:21.611Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/actions/cmx9pqbuz006zigbwb0zhna3b/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9pq86y0067igbwgjscnqyw/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 14 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/wjwoHiH5F2ru | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 50 | pass | pass |
| DELETE /api/v1/me/devices/cmx9pq86y0067igbwgjscnqyw | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 333 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 310 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 377 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 562 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T00:56:25.000Z | false | 125 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 52 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 52 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 212 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1401 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 430 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 27 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 235 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T01:10:07.772Z | false | 68 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T01:10:07.775Z | false | 62 | pass | pass · Replay strictly after Last-Event-ID 5728 |

Passed 390/390. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
