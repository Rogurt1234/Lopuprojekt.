# Real backend endpoint audit (phase2-coverage)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 39 | — | — | 94 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 39 | — | — | 84 | pass | pass |
| GET /health/ready | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 2481 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T04:52:11.000Z | false | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T04:54:00.000Z | false | 22 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T04:54:00.000Z | false | 774 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 198 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 289 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 377 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 217 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 173 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 111 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 386 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 294 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 19 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T04:54:00.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8iij1r002gigl0iwa4gy7s | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T05:03:32.746Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T05:03:32.746Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T05:03:32.806Z | false | 11 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8iq7r90001igykq4ketc19 | 200 | — | 2026-12-04T05:03:32.806Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8iq7pm001riga0s195ctz9 | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 12 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8iqa1p001tiga0lxi15yi8 | 200 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8iqa1p001tiga0lxi15yi8 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1068 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T05:03:39.285Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T04:52:10.000Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T05:03:40.487Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T05:03:40.487Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8iqdon001xiga0dkhipbbv | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T05:03:40.018Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T05:03:40.018Z | false | 23 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 18 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 33 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T04:54:00.000Z | false | 85 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-03T19:25:14.899Z | false | 54 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 960 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 16 | 2026-12-03T22:45:20.000Z | false | 1160 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 78 | 2026-12-04T00:00:00.000Z | false | 94 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 182 | 2026-12-04T04:49:46.000Z | false | 177 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 12 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T03:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T03:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 108 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T05:00:00.000Z | true | 330 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T05:00:00.000Z | true | 327 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T04:44:52.000Z | false | 118 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 478 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T04:50:00.000Z | false | 180 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T05:00:00.000Z | false | 212 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T07:00:00.000Z | false | 186 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 224 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T04:53:44.000Z | false | 208 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 2412 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T05:00:00.000Z | true | 29 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T04:52:11.000Z | false | 2023 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T05:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796360400/0/0/0.png | 200 | — | — | — | 189 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T05:03:51.000Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T05:03:51.000Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T05:03:51.000Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8iqlsn0027iga0oc2b43po | 200 | — | 2026-12-04T05:03:51.000Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T05:03:52.256Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx8iqmrk0003igykrmdf3tns/read | 200 | — | 2026-12-04T05:03:52.256Z | — | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T05:03:52.256Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 6164 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T05:03:54.024Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8iqo4o0029iga09c3i5q37 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T05:03:55.228Z | — | 30 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 13 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T05:03:57.107Z | false | 80 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T05:03:57.716Z | false | 84 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/7b7b4276-7734-4758-85de-2e1eaf596a33 | 200 | 0 | 2026-12-04T05:03:57.706Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/510be065-8b1f-42cf-b1a9-9799ee7e2dcc | 200 | — | 2026-12-04T05:03:57.107Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/7b7b4276-7734-4758-85de-2e1eaf596a33/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 803 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8iqp23002aiga0a4p6087u/home | 200 | — | 2026-12-04T05:03:57.706Z | false | 35 | pass | pass |
| POST /api/v1/devices/cmx8iqp23002aiga0a4p6087u/home/actions | 409 | — | — | — | 36 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8iqp23002aiga0a4p6087u/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T05:04:03.290Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8iqp23002aiga0a4p6087u/home-commands/claim | 200 | — | — | false | 24 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8iqp23002aiga0a4p6087u/home-commands/audit-missing/result | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/7b7b4276-7734-4758-85de-2e1eaf596a33 | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T05:04:06.308Z | false | 23 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T05:04:06.308Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8iqxlw002ciga0s7dyypo7 | 200 | 0 | 2026-12-04T05:04:06.308Z | false | 11 | pass | pass |
| PATCH /api/v1/households/cmx8iqxlw002ciga0s7dyypo7 | 200 | — | 2026-12-04T05:04:06.308Z | false | 33 | pass | pass |
| GET /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/space | 200 | — | 2026-12-04T05:04:06.308Z | false | 12 | pass | pass |
| GET /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/lists | 201 | — | 2026-12-04T05:04:10.551Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/lists/cmx8ir0vr002eiga00hilapkv | 200 | — | 2026-12-04T05:04:10.551Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/lists/cmx8ir0vr002eiga00hilapkv/items | 201 | — | 2026-12-04T05:04:11.769Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/lists/cmx8ir0vr002eiga00hilapkv/items/cmx8ir1tk002giga05xe6tm2g | 200 | — | 2026-12-04T05:04:11.769Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/notes | 201 | — | 2026-12-04T05:04:12.983Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/notes/cmx8ir2rb002iiga0y2q1965y | 200 | — | 2026-12-04T05:04:12.983Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/reminders | 201 | — | 2026-12-04T05:04:14.203Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/reminders/cmx8ir3p7002kiga0lcbps8cf | 200 | — | 2026-12-04T05:04:14.203Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T05:04:16.018Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/devices/cmx8ir53m002liga042215suu | 200 | — | 2026-12-04T05:04:06.308Z | false | 33 | pass | pass |
| GET /api/v1/devices/cmx8ir53m002liga042215suu/household | 200 | — | 2026-12-04T05:04:14.203Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx8ir53m002liga042215suu/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8ir53m002liga042215suu/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/devices/cmx8ir53m002liga042215suu | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T05:04:19.656Z | false | 37 | pass | pass |
| DELETE /api/v1/me/parcels/3787aa41-47a9-4d89-b08c-d692e8290162 | 204 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T05:04:21.926Z | false | 1287 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 250 | pass | pass |
| PATCH /api/v1/me/calendars/connections/0904af05-113e-459a-a3da-16bde8e04dbd | 200 | — | 2026-12-04T05:04:21.926Z | false | 113 | pass | pass |
| POST /api/v1/me/calendars/connections/0904af05-113e-459a-a3da-16bde8e04dbd/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 7 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/0904af05-113e-459a-a3da-16bde8e04dbd | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/lists/cmx8ir0vr002eiga00hilapkv/items/cmx8ir1tk002giga05xe6tm2g | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/lists/cmx8ir0vr002eiga00hilapkv | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/notes/cmx8ir2rb002iiga0y2q1965y | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7/reminders/cmx8ir3p7002kiga0lcbps8cf | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8iqxlw002ciga0s7dyypo7 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 57 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 46 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 43 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 91 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T03:05:01.180Z | false | 1180 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 75 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 46 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 17 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 14 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 40 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T05:04:33.722Z | false | 23 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/56c6da32-caf4-4b4b-a940-41b9ac4394c2 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T05:04:35.530Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T05:04:35.530Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8irk5m0031iga01qagbgeg/label | 200 | — | — | false | 26 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8iq5na001piga04yjw2et3 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-bdd67678cbbe11dd8fd3 | 200 | 1 | 2026-12-04T05:04:30.697Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/users/cmx8irgfd0004igykq3ki3ekq | 200 | — | 2026-12-04T05:04:30.697Z | false | 27 | pass | pass |
| PATCH /api/v1/admin/users/cmx8irgfd0004igykq3ki3ekq | 200 | — | 2026-12-04T05:04:30.697Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 58 | — | false | 78 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 62 | 2026-12-04T05:03:48.683Z | false | 314 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 9 | 2026-12-04T05:00:00.277Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T05:04:35.023Z | false | 26 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T05:04:38.588Z | false | 28 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 19 | 2026-12-04T05:04:38.601Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8iq5na001piga04yjw2et3 | 200 | 23 | 2026-12-04T05:04:38.638Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 46 | — | false | 22 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T05:04:39.182Z | — | 24 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T05:04:41.011Z | false | 29 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8irodv0044iga02a5kogxs | 200 | — | 2026-12-04T05:04:41.011Z | false | 23 | pass | pass |
| GET /api/v1/admin/experiments/cmx8irodv0044iga02a5kogxs/results | 200 | 0 | 2026-12-04T05:04:41.011Z | false | 22 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/me/experiments/cmx8irodv0044iga02a5kogxs/events | 202 | — | — | false | 18 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8irmz1003ziga00akwbsou/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/experiments/cmx8irodv0044iga02a5kogxs/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T05:04:42.839Z | false | 31 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8irmz1003ziga00akwbsou/releases?version=0.0.0-audit.probef9374d4b016df0e8 | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/releases/cmx8irq8u004biga09i6ohwbq/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8i8wy700ggig5s97p7fyo8/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 7 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/translations | 200 | 1 | — | false | 24 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8av9s6002eig1w7a1ogj0o/briefing/audio?lang=et | 200 | — | — | false | 98 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 22 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/narration | 200 | — | — | false | 44 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 3 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8i8xz600ghig5sw7xfznm5/coverage | 200 | 2 | 2026-12-04T04:44:52.000Z | false | 51 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/coverage | 200 | 2 | 2026-12-04T04:44:52.000Z | false | 42 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/devices/cmx8irmz1003ziga00akwbsou/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/feedback | 201 | — | 2026-12-04T05:04:47.990Z | false | 17 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8irmz1003ziga00akwbsou/feature-flags | 200 | 46 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8iq5na001piga04yjw2et3&paired=true&online=true | 200 | 1 | 2026-12-04T05:04:48.601Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx8irmz1003ziga00akwbsou | 200 | — | 2026-12-04T05:04:48.601Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T05:04:49.219Z | false | 27 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8irupv004liga0w9fetlnp | 200 | — | 2026-12-04T05:04:49.219Z | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8irmz1003ziga00akwbsou | 200 | 1 | 2026-12-04T05:04:49.219Z | false | 14 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8irupv004liga0w9fetlnp | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T05:04:51.023Z | false | 25 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T05:04:51.023Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8irmz1003ziga00akwbsou/broadcasts | 200 | 1 | 2026-12-04T05:04:51.023Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8irw3z004viga0zla7sj45 | 204 | — | — | — | 23 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8irgfi0005igykmv35nhrj | 200 | — | 2026-12-04T05:04:52.236Z | false | 30 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T05:04:52.236Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8irgfi0005igykmv35nhrj | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T05:04:47.990Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8irgfm0007igyk0scwsx22 | 200 | — | 2026-12-04T05:04:30.707Z | false | 25 | pass | pass |
| GET /api/v1/me/devices/cmx8irmz1003ziga00akwbsou/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8irmz1003ziga00akwbsou/log-consents | 201 | — | 2026-12-04T05:04:54.037Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx8irmz1003ziga00akwbsou/log-requests | 202 | — | 2026-12-04T05:04:54.653Z | false | 28 | pass | pass |
| GET /api/v1/admin/devices/cmx8irmz1003ziga00akwbsou/log-requests | 200 | 1 | 2026-12-04T05:04:54.653Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8irmz1003ziga00akwbsou/log-requests | 200 | 1 | 2026-12-04T05:04:54.653Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx8irmz1003ziga00akwbsou/log-requests/cmx8irywt005figa08s8av2ly/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8irmz1003ziga00akwbsou/log-requests/cmx8irywt005figa08s8av2ly | 200 | 1 | 2026-12-04T05:04:54.653Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx8irmz1003ziga00akwbsou/log-consents/cmx8iryfp005biga0dljruhdb | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 26 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 42 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 186 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 191 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 132 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 133 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 55 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 81 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 83 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 437 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 18 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 21 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T05:05:05.535Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/status | 200 | — | 2026-12-04T05:05:05.535Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T05:05:05.535Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8is7b3005oiga03sgh7bl1 | 200 | — | 2026-12-04T05:05:05.535Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/display-settings | 200 | 11 | — | — | 70 | pass | pass |
| GET /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/feed | 200 | 80 | 2026-12-04T05:05:08.032Z | false | 3131 | pass | pass |
| POST /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/events | 202 | — | — | — | 49 | pass | pass |
| POST /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/heartbeat | 200 | 0 | — | — | 53 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T05:05:11.767Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/actions | 201 | — | 2026-12-04T05:05:12.368Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/actions | 200 | 1 | 2026-12-04T05:05:12.368Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/actions/cmx8isckv006ciga0h1f6u5an/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmx8is7b3005oiga03sgh7bl1/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 62 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 68 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 12 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/wzmkAN9KJYc6 | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T05:05:14.186Z | false | 56 | pass | pass |
| DELETE /api/v1/me/devices/cmx8is7b3005oiga03sgh7bl1 | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 38 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 8 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 330 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 321 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 122 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T04:54:00.000Z | false | 2309 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 97 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 95 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 224 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 246 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1863 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1248 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 504 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 251 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 34 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 52 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 376/376. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
