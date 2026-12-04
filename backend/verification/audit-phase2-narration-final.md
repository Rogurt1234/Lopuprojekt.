# Real backend endpoint audit (phase2-narration-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 39 | — | — | 90 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 39 | — | — | 75 | pass | pass |
| GET /health/ready | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 952 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T04:32:25.000Z | false | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T04:38:48.000Z | false | 21 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 94 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 8 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T04:30:27.000Z | false | 750 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 182 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 317 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 216 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 152 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 160 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 355 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 288 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T04:38:48.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx8hv9jz002iig5snccv0xj3 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T04:42:38.199Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T04:42:38.199Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T04:42:38.245Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8hzbqd0001ig5g4apnisll | 200 | — | 2026-12-04T04:42:38.245Z | — | 22 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8hzbp3000sigus783leu60 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8hze18000uigusb7s6tbqw | 200 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8hze18000uigusb7s6tbqw | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 926 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T04:42:44.597Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T04:33:50.000Z | false | 21 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T04:42:45.814Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T04:42:45.814Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8hzhkm000yigusozhg4980 | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T04:42:45.025Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T04:42:45.025Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 13 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 27 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T04:38:48.000Z | false | 76 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-03T19:25:14.899Z | false | 54 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 37 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2519 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 33 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 16 | 2026-12-03T22:45:20.000Z | false | 1093 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 77 | 2026-12-04T00:00:00.000Z | false | 76 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 176 | 2026-12-04T03:49:06.000Z | false | 165 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T03:55:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T03:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 91 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T04:30:00.000Z | true | 132 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T04:30:00.000Z | true | 135 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T04:32:25.000Z | false | 97 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 471 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T04:30:00.000Z | false | 178 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T04:40:00.000Z | false | 217 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T06:30:00.000Z | false | 191 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T04:32:51.000Z | false | 220 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T04:00:00.000Z | true | 22 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 18 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T04:30:27.000Z | false | 1655 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T04:40:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796359200/0/0/0.png | 200 | — | — | — | 178 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T04:42:54.348Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T04:42:54.348Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T04:42:54.348Z | — | 17 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8hzo5n0018igusqktqbcsg | 200 | — | 2026-12-04T04:42:54.348Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T04:42:55.604Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8hzp4k0003ig5g4udwxwwi/read | 200 | — | 2026-12-04T04:42:55.604Z | — | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T04:42:55.604Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 6123 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T04:42:57.369Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8hzqhk001eiguss3p6fwon | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:42:58.591Z | — | 44 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T04:43:00.763Z | false | 383 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T04:43:01.047Z | false | 72 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/0f403d20-fba0-47cb-8386-9a255a83d5e5 | 200 | 0 | 2026-12-04T04:43:01.040Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ed934d63-c155-43c4-8f78-5852da7ecb03 | 200 | — | 2026-12-04T04:43:00.763Z | false | 18 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 33 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/0f403d20-fba0-47cb-8386-9a255a83d5e5/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8hzrfi001figusqalp9uc8/home | 200 | — | 2026-12-04T04:43:01.040Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8hzrfi001figusqalp9uc8/home/actions | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8hzrfi001figusqalp9uc8/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T04:43:06.475Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8hzrfi001figusqalp9uc8/home-commands/claim | 200 | — | — | false | 21 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8hzrfi001figusqalp9uc8/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/0f403d20-fba0-47cb-8386-9a255a83d5e5 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T04:43:09.506Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T04:43:09.506Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8hzzuq001higush1le0cqe | 200 | 0 | 2026-12-04T04:43:09.506Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8hzzuq001higush1le0cqe | 200 | — | 2026-12-04T04:43:09.506Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx8hzzuq001higush1le0cqe/space | 200 | — | 2026-12-04T04:43:09.506Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8hzzuq001higush1le0cqe/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/lists | 201 | — | 2026-12-04T04:43:13.738Z | false | 37 | pass | pass |
| PATCH /api/v1/households/cmx8hzzuq001higush1le0cqe/lists/cmx8i034a001jigussugr80hz | 200 | — | 2026-12-04T04:43:13.738Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/lists/cmx8i034a001jigussugr80hz/items | 201 | — | 2026-12-04T04:43:14.945Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8hzzuq001higush1le0cqe/lists/cmx8i034a001jigussugr80hz/items/cmx8i041s001ligusi2h5n87o | 200 | — | 2026-12-04T04:43:14.945Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/notes | 201 | — | 2026-12-04T04:43:16.142Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8hzzuq001higush1le0cqe/notes/cmx8i04z2001nigusazjulpgl | 200 | — | 2026-12-04T04:43:16.142Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/reminders | 201 | — | 2026-12-04T04:43:17.351Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8hzzuq001higush1le0cqe/reminders/cmx8i05wn001pigusoyzubcnv | 200 | — | 2026-12-04T04:43:17.351Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8hzzuq001higush1le0cqe/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:43:19.154Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx8hzzuq001higush1le0cqe/devices/cmx8i07aq001qiguscx4x11hr | 200 | — | 2026-12-04T04:43:09.506Z | false | 34 | pass | pass |
| GET /api/v1/devices/cmx8i07aq001qiguscx4x11hr/household | 200 | — | 2026-12-04T04:43:17.351Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8i07aq001qiguscx4x11hr/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8i07aq001qiguscx4x11hr/household/actions | 200 | — | — | false | 38 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/devices/cmx8i07aq001qiguscx4x11hr | 204 | — | — | — | 37 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T04:43:22.778Z | false | 35 | pass | pass |
| DELETE /api/v1/me/parcels/fc0df890-ba92-474b-98f2-ef305a97e5f7 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T04:43:24.093Z | false | 323 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 197 | pass | pass |
| PATCH /api/v1/me/calendars/connections/a7455840-ac27-412d-b4c4-4a70a2803752 | 200 | — | 2026-12-04T04:43:24.093Z | false | 29 | pass | pass |
| POST /api/v1/me/calendars/connections/a7455840-ac27-412d-b4c4-4a70a2803752/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/a7455840-ac27-412d-b4c4-4a70a2803752 | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/lists/cmx8i034a001jigussugr80hz/items/cmx8i041s001ligusi2h5n87o | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/lists/cmx8i034a001jigussugr80hz | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/notes/cmx8i04z2001nigusazjulpgl | 204 | — | — | — | 81 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe/reminders/cmx8i05wn001pigusoyzubcnv | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8hzzuq001higush1le0cqe | 204 | — | — | — | 27 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 67 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 92 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T03:05:01.180Z | false | 1059 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 45 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 15 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 25 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 38 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T04:43:35.702Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/c7b5c1e9-508a-41cf-ac1f-9b1a2e33337b | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T04:43:37.514Z | false | 22 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T04:43:37.514Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8i0lgq0026igusn87j3tdk/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8hz9l7000qigusy55j1had | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-b82939da812f762b8fee | 200 | 1 | 2026-12-04T04:43:32.682Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8i0hqh0004ig5gircbzknh | 200 | — | 2026-12-04T04:43:32.682Z | false | 26 | pass | pass |
| PATCH /api/v1/admin/users/cmx8i0hqh0004ig5gircbzknh | 200 | — | 2026-12-04T04:43:32.682Z | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 58 | — | false | 79 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 62 | 2026-12-04T04:42:52.363Z | false | 279 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 10 | 2026-12-04T04:39:23.913Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 19 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T04:43:35.024Z | false | 23 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T04:43:40.536Z | false | 23 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 18 | 2026-12-04T04:43:40.548Z | false | 24 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8hz9l7000qigusy55j1had | 200 | 23 | 2026-12-04T04:43:40.581Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 45 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:43:41.132Z | — | 20 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T04:43:42.968Z | false | 28 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8i0po70039igusegtwjfbc | 200 | — | 2026-12-04T04:43:42.968Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx8i0po70039igusegtwjfbc/results | 200 | 0 | 2026-12-04T04:43:42.968Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/me/experiments/cmx8i0po70039igusegtwjfbc/events | 202 | — | — | false | 15 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8i0o970034igusnmdd3u89/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/experiments/cmx8i0po70039igusegtwjfbc/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T04:43:44.800Z | false | 32 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8i0o970034igusnmdd3u89/releases?version=0.0.0-audit.probe10291806d6cd1035 | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/releases/cmx8i0rjb003gigus832nk0l7/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8hr2tm002iig0oarqbu7y4/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/translations | 200 | 1 | — | false | 31 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx7xd3ls001hig4c7as5n8la/briefing/audio?lang=et | 200 | — | — | false | 104 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 22 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/narration | 200 | — | — | false | 56 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/devices/cmx8i0o970034igusnmdd3u89/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/feedback | 201 | — | 2026-12-04T04:43:48.996Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8i0o970034igusnmdd3u89/feature-flags | 200 | 45 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/heartbeat | 200 | 0 | — | — | 20 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8hz9l7000qigusy55j1had&paired=true&online=true | 200 | 1 | 2026-12-04T04:43:49.593Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx8i0o970034igusnmdd3u89 | 200 | — | 2026-12-04T04:43:49.593Z | false | 18 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T04:43:50.204Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8i0v98003qigusut5uwzvf | 200 | — | 2026-12-04T04:43:50.204Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8i0o970034igusnmdd3u89 | 200 | 1 | 2026-12-04T04:43:50.204Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8i0v98003qigusut5uwzvf | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T04:43:52.016Z | false | 30 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T04:43:52.016Z | false | 17 | pass | pass |
| GET /api/v1/devices/cmx8i0o970034igusnmdd3u89/broadcasts | 200 | 1 | 2026-12-04T04:43:52.016Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8i0wnk0040igus3rjlar9p | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8i0hqo0005ig5guxe6qln4 | 200 | — | 2026-12-04T04:43:53.219Z | false | 27 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T04:43:53.219Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8i0hqo0005ig5guxe6qln4 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T04:43:48.996Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8i0hqu0007ig5g37w4yjvo | 200 | — | 2026-12-04T04:43:32.695Z | false | 21 | pass | pass |
| GET /api/v1/me/devices/cmx8i0o970034igusnmdd3u89/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8i0o970034igusnmdd3u89/log-consents | 201 | — | 2026-12-04T04:43:55.065Z | false | 60 | pass | pass |
| POST /api/v1/admin/devices/cmx8i0o970034igusnmdd3u89/log-requests | 202 | — | 2026-12-04T04:43:55.638Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx8i0o970034igusnmdd3u89/log-requests | 200 | 1 | 2026-12-04T04:43:55.638Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8i0o970034igusnmdd3u89/log-requests | 200 | 1 | 2026-12-04T04:43:55.638Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/log-requests/cmx8i0zg5004kigus5j3dic96/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8i0o970034igusnmdd3u89/log-requests/cmx8i0zg5004kigus5j3dic96 | 200 | 1 | 2026-12-04T04:43:55.638Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8i0o970034igusnmdd3u89/log-consents/cmx8i0z08004gigusizle0qa2 | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 28 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 42 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 263 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 170 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 45 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 66 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 42 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 489 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 12 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 20 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T04:44:06.516Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx8i17ub004tigus56g9gdxa/status | 200 | — | 2026-12-04T04:44:06.516Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T04:44:06.516Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8i17ub004tigus56g9gdxa | 200 | — | 2026-12-04T04:44:06.516Z | — | 16 | pass | pass |
| GET /api/v1/devices/cmx8i17ub004tigus56g9gdxa/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8i17ub004tigus56g9gdxa/display-settings | 200 | 11 | — | — | 33 | pass | pass |
| GET /api/v1/devices/cmx8i17ub004tigus56g9gdxa/feed | 200 | 80 | 2026-12-04T04:44:08.992Z | false | 3354 | pass | pass |
| POST /api/v1/devices/cmx8i17ub004tigus56g9gdxa/events | 202 | — | — | — | 50 | pass | pass |
| POST /api/v1/devices/cmx8i17ub004tigus56g9gdxa/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T04:44:12.952Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8i17ub004tigus56g9gdxa/actions | 201 | — | 2026-12-04T04:44:13.554Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8i17ub004tigus56g9gdxa/actions | 200 | 1 | 2026-12-04T04:44:13.554Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8i17ub004tigus56g9gdxa/actions/cmx8i1d9u005oigusahqm95sl/ack | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8i17ub004tigus56g9gdxa/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 15 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/WpbhaIadyYj6 | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T04:44:15.368Z | false | 51 | pass | pass |
| DELETE /api/v1/me/devices/cmx8i17ub004tigus56g9gdxa | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 291 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 307 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 2 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 118 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T04:32:25.000Z | false | 1756 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 105 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 90 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 219 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1398 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 25 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 412 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 228 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 30 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 34 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 373/373. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
